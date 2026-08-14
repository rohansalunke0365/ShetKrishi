"""
Weather Service for FarmSathi.
Fetches free weather data from Open-Meteo API (no API key required).
Supports village-level geocoding via OpenStreetMap Nominatim (free, no API key).
"""
import requests
import time
from data.crops import get_district_coords, DEFAULT_COORDS

OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast"
NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"

# Crop-stage water requirements in mm per day (approximate)
CROP_STAGE_WATER = {
    "germination": 2.0,
    "vegetative": 4.0,
    "flowering": 5.0,
    "maturity": 3.0,
    "harvest": 1.0,
}

# Simple in-memory cache for geocoding (avoid rate limits)
_geocode_cache = {}


def geocode_location(village: str = "", block: str = "", district: str = "", state: str = ""):
    """
    Resolve a village/block/district to lat/lon coordinates using OpenStreetMap Nominatim.
    Free, no API key required. Rate-limited to 1 req/sec.

    Returns (lat, lon) tuple or None if not found.
    """
    # Build search query
    parts = []
    if village:
        parts.append(village)
    if block:
        parts.append(block)
    if district:
        parts.append(district)
    if state:
        parts.append(state)
    if not parts:
        return None

    query = ", ".join(parts)
    cache_key = query.lower()

    # Check cache
    if cache_key in _geocode_cache:
        return _geocode_cache[cache_key]

    params = {
        "q": query,
        "format": "json",
        "limit": 1,
        "countrycodes": "in",
    }

    try:
        # Rate limit: 1 request per second
        time.sleep(1)
        response = requests.get(NOMINATIM_URL, params=params, timeout=10, headers={"User-Agent": "FarmSathi/1.0"})
        response.raise_for_status()
        data = response.json()
        if data:
            lat = float(data[0]["lat"])
            lon = float(data[0]["lon"])
            _geocode_cache[cache_key] = (lat, lon)
            return (lat, lon)
    except requests.RequestException as e:
        print(f"Geocoding error: {e}")
    except (ValueError, IndexError, KeyError) as e:
        print(f"Geocoding parse error: {e}")

    # Try without village (just block/district)
    if village:
        return geocode_location("", block, district, state)

    return None


def get_weather_forecast(district: str = "", village: str = "", block: str = "", state: str = "", days: int = 5):
    """
    Fetch weather forecast for a district or village using Open-Meteo API.

    Priority:
    1. Village-level geocoding (most accurate)
    2. District-level coordinates

    Returns dict with current conditions and daily forecast.
    """
    # Try village-level first
    lat, lon = None, None
    location_label = district or "Your area"

    if village or block:
        coords = geocode_location(village, block, district, state)
        if coords:
            lat, lon = coords
            location_label = village or block or district

    # Fall back to district coords
    if lat is None:
        lat, lon = get_district_coords(district)

    params = {
        "latitude": lat,
        "longitude": lon,
        "current": "temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m",
        "daily": (
            "temperature_2m_max,temperature_2m_min,"
            "precipitation_probability_max,precipitation_sum,"
            "weather_code,wind_speed_10m_max"
        ),
        "timezone": "Asia/Kolkata",
        "forecast_days": days,
    }

    try:
        response = requests.get(OPEN_METEO_URL, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()
    except requests.RequestException:
        # Return a fallback if API fails (keeps demo working offline)
        return _fallback_forecast(location_label)

    return _format_forecast(data, location_label)


def _format_forecast(data: dict, location_label: str):
    """Format Open-Meteo response into a farmer-friendly structure."""
    current = data.get("current", {})
    daily = data.get("daily", {})

    weather_codes = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        51: "Light drizzle",
        61: "Light rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Light snow",
        80: "Light rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        95: "Thunderstorm",
    }

    current_code = current.get("weather_code", 0)
    current_desc = weather_codes.get(current_code, "Unknown")

    daily_forecast = []
    for i in range(len(daily.get("time", []))):
        date = daily["time"][i]
        code = daily["weather_code"][i]
        daily_forecast.append(
            {
                "date": date,
                "temp_max": daily["temperature_2m_max"][i],
                "temp_min": daily["temperature_2m_min"][i],
                "precip_probability": daily["precipitation_probability_max"][i],
                "precipitation_mm": daily["precipitation_sum"][i],
                "weather": weather_codes.get(code, "Unknown"),
                "wind_speed_max": daily["wind_speed_10m_max"][i],
            }
        )

    # Determine rain expectation for the next 2 days
    rain_expected = False
    rain_days = []
    for day in daily_forecast[:2]:
        if day["precip_probability"] >= 40 or day["precipitation_mm"] > 2:
            rain_expected = True
            rain_days.append(day["date"])

    # Generate rain implication text
    rain_implication = _generate_rain_implication(daily_forecast, rain_expected, rain_days)

    return {
        "location": location_label,
        "district": location_label,
        "current": {
            "temperature": current.get("temperature_2m"),
            "humidity": current.get("relative_humidity_2m"),
            "precipitation": current.get("precipitation"),
            "weather": current_desc,
            "wind_speed": current.get("wind_speed_10m"),
        },
        "daily": daily_forecast,
        "rain_expected_next_2_days": rain_expected,
        "rain_dates": rain_days,
        "rain_implication": rain_implication,
        "source": "Open-Meteo (free, no API key required)",
    }


def _generate_rain_implication(daily_forecast, rain_expected, rain_days):
    """Generate a farmer-friendly rain implication message."""
    if not rain_expected:
        return "No significant rain expected in the next 2 days. Good for field work, harvesting, and drying crops."

    # Find the heaviest rain day
    max_precip = 0
    max_day = None
    for day in daily_forecast[:2]:
        if day["precipitation_mm"] > max_precip:
            max_precip = day["precipitation_mm"]
            max_day = day

    if max_precip >= 20:
        return f"Heavy rain expected ({max_precip}mm) on {max_day['date']}. Avoid harvesting, delay irrigation, and ensure proper drainage to prevent waterlogging."
    elif max_precip >= 10:
        return f"Moderate rain expected ({max_precip}mm) on {max_day['date']}. Delay irrigation and protect harvested crops from moisture."
    else:
        return f"Light rain expected on {', '.join(rain_days) if rain_days else 'the coming days'}. Good for sowing and transplanting. Monitor soil moisture."


def _fallback_forecast(location_label: str):
    """Provide a sensible fallback when the API is unreachable."""
    return {
        "location": location_label,
        "district": location_label,
        "current": {
            "temperature": 28.0,
            "humidity": 60.0,
            "precipitation": 0.0,
            "weather": "Partly cloudy (offline data)",
            "wind_speed": 8.0,
        },
        "daily": [
            {
                "date": "Today",
                "temp_max": 30.0,
                "temp_min": 22.0,
                "precip_probability": 60.0,
                "precipitation_mm": 5.0,
                "weather": "Light rain",
                "wind_speed_max": 15.0,
            },
            {
                "date": "Tomorrow",
                "temp_max": 29.0,
                "temp_min": 21.0,
                "precip_probability": 40.0,
                "precipitation_mm": 2.0,
                "weather": "Partly cloudy",
                "wind_speed_max": 12.0,
            },
        ],
        "rain_expected_next_2_days": True,
        "rain_dates": ["Today"],
        "rain_implication": "Light rain expected. Good for sowing and transplanting. Monitor soil moisture.",
        "source": "Offline fallback (API unavailable)",
    }


def irrigation_advice(
    district: str,
    crop: str,
    crop_stage: str,
    days_since_irrigation: int,
    soil_moisture: str = "normal",
    village: str = "",
    block: str = "",
    state: str = "",
):
    """
    Generate irrigation advice based on weather and crop stage.
    Integrates AI for personalized village-level water planning.

    Logic:
    - If rain expected in next 2 days (prob >= 40%): DELAY irrigation
    - If soil moisture is low and no rain expected: IRRIGATE NOW
    - If crop stage requires high water and days since irrigation is long: IRRIGATE
    - Otherwise: watch / adjust
    - AI enhancement provides crop-specific, location-specific planning
    """
    forecast = get_weather_forecast(district, village=village, block=block, state=state, days=3)
    stage = crop_stage.strip().lower() if crop_stage else "vegetative"

    # Normalize stage
    stage_key = "vegetative"
    if stage in ["germination", "sowing", "seedling"]:
        stage_key = "germination"
    elif stage in ["flowering", "flowering stage"]:
        stage_key = "flowering"
    elif stage in ["maturity", "ripening", "grain filling"]:
        stage_key = "maturity"
    elif stage in ["harvest", "harvesting"]:
        stage_key = "harvest"

    daily_water_need = CROP_STAGE_WATER.get(stage_key, 4.0)

    rain_expected = forecast["rain_expected_next_2_days"]
    rain_dates = forecast["rain_dates"]

    current_precip = forecast["current"]["precipitation"] or 0.0
    today_weather = forecast["daily"][0] if forecast["daily"] else {}
    today_precip = today_weather.get("precipitation_mm", 0) or 0

    # Decision logic
    if rain_expected:
        action = "DELAY"
        advice = (
            f"Rain is expected in the next 2 days "
            f"({', '.join(rain_dates) if rain_dates else 'soon'}). "
            f"Delay irrigation to save water and avoid waterlogging."
        )
        confidence = "High"
    elif soil_moisture == "low":
        action = "IRRIGATE NOW"
        advice = (
            f"Soil moisture is low and no rain is expected. "
            f"Irrigate the {crop} field today "
            f"({int(daily_water_need * 5)} mm recommended)."
        )
        confidence = "High"
    elif days_since_irrigation >= 7 and daily_water_need >= 4:
        action = "IRRIGATE NOW"
        advice = (
            f"It has been {days_since_irrigation} days since last irrigation "
            f"and the {stage_key} stage needs regular water. "
            f"Irrigate today ({int(daily_water_need * 5)} mm recommended)."
        )
        confidence = "Medium"
    elif days_since_irrigation >= 4 and daily_water_need >= 5:
        action = "IRRIGATE NOW"
        advice = (
            f"The {stage_key} stage requires frequent watering, and it has been "
            f"{days_since_irrigation} days since last irrigation. Irrigate today."
        )
        confidence = "Medium"
    elif current_precip > 3 or today_precip > 3:
        action = "SKIP"
        advice = (
            "Recent rain has already moistened the soil. No irrigation needed today."
        )
        confidence = "High"
    else:
        action = "WATCH"
        advice = (
            f"Conditions are normal. Check soil moisture again in 2 days. "
            f"The {stage_key} stage needs about {daily_water_need} mm/day."
        )
        confidence = "Medium"

    result = {
        "district": district,
        "village": village or district,
        "crop": crop,
        "crop_stage": stage_key,
        "days_since_irrigation": days_since_irrigation,
        "soil_moisture": soil_moisture,
        "daily_water_need_mm": daily_water_need,
        "action": action,
        "advice": advice,
        "confidence": confidence,
        "rain_expected_next_2_days": rain_expected,
        "rain_dates": rain_dates,
        "forecast": forecast,
    }

    # ---- AI-Enhanced Irrigation Planning ----
    # Build context from weather + crop + location for personalized AI advice
    try:
        from services.nvidia_ai import chat_with_assistant
        
        weather_summary = (
            f"{forecast['current']['temperature']}°C, {forecast['current']['weather']}, "
            f"humidity {forecast['current']['humidity']}%, "
            f"rain probability next 2 days {forecast['daily'][0]['precip_probability']}%, "
            f"expected rain {', '.join(rain_dates) if rain_dates else 'None'}"
        )
        
        ai_context = {
            "location": f"{village or 'village'}, {block or 'block'}, {district} district, {state or 'Maharashtra'} state",
            "crop": crop,
            "crop_stage": stage_key,
            "daily_water_need_mm": daily_water_need,
            "days_since_irrigation": days_since_irrigation,
            "soil_moisture": soil_moisture,
            "weather": weather_summary,
            "recommended_action": action,
        }
        
        ai_prompt = (
            f"Based on the following field conditions, provide a detailed 7-day irrigation schedule "
            f"and water management plan for the farmer. Farmer's location: {ai_context['location']}. "
            f"Crop: {crop} at {stage_key} stage. Daily water need: {daily_water_need} mm/day. "
            f"Days since last irrigation: {days_since_irrigation}. Soil moisture: {soil_moisture}. "
            f"Weather: {weather_summary}. Recommended action: {action}. "
            f"Give practical advice in 150 words or less with specific days and amounts."
        )
        
        ai_response = chat_with_assistant(message=ai_prompt, language="en", context=ai_context)
        if ai_response:
            result["ai_irrigation_plan"] = ai_response.strip()
            result["ai_enhanced"] = True
        else:
            result["ai_enhanced"] = False
    except Exception as e:
        print(f"AI irrigation enhancement failed: {e}")
        result["ai_enhanced"] = False

    return result
