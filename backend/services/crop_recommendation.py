"""
Crop Recommendation Engine for FarmSathi.
Scores crops based on soil, season, water availability, temperature, and weather.
Includes seed quantity recommendations based on farm area.
"""
from data.crops import (
    CROPS,
    normalize_soil,
    normalize_season,
    normalize_water,
    get_district_coords,
)
from services.weather import get_weather_forecast, geocode_location

# Seed rate per acre (kg/acre) for common crops
SEED_RATES = {
    "Onion": 4.0,
    "Wheat": 40.0,
    "Maize": 8.0,
    "Rice": 20.0,
    "Cotton": 2.5,
    "Sugarcane": 2000.0,  # setts/acre
    "Tomato": 0.2,
    "Potato": 500.0,  # seed tubers kg/acre
    "Groundnut": 40.0,
    "Soybean": 30.0,
    "Chilli": 0.5,
    "Mustard": 2.0,
    "Grapes": 200.0,  # cuttings
    "Pomegranate": 100.0,  # saplings
    "Banana": 400.0,  # suckers
    "Tur (Arhar)": 8.0,
    "Gram (Chickpea)": 30.0,
    "Jowar (Sorghum)": 8.0,
    "Bajra (Pearl Millet)": 3.0,
    "Turmeric": 500.0,  # rhizomes kg/acre
    "Ginger": 400.0,  # rhizomes kg/acre
    "Cabbage": 0.3,
    "Cauliflower": 0.3,
    "Brinjal (Eggplant)": 0.2,
    "Okra (Bhindi)": 4.0,
    "Coriander": 5.0,
    "Fenugreek (Methi)": 10.0,
    "Moong (Green Gram)": 8.0,
    "Urad (Black Gram)": 8.0,
    "Sunflower": 4.0,
    "Safflower": 8.0,
    "Apple": 100.0,  # saplings
    "Citrus (Orange/Lemon)": 100.0,  # saplings
    "Strawberry": 2000.0,  # runners
    "Peach": 100.0,  # saplings
    "Pepper (Bell)": 0.3,
    "Raspberry": 500.0,  # canes
}


def recommend_crops(
    district: str = "",
    season: str = "rabi",
    soil: str = "loamy",
    water: str = "medium",
    temperature: float = None,
    village: str = "",
    block: str = "",
    state: str = "",
    area_acres: float = None,
    top_n: int = 3,
):
    """
    Recommend the best crops for given conditions.

    Returns a list of dicts with crop name, score, reason, and seed quantity.
    """
    soil_norm = normalize_soil(soil)
    season_norm = normalize_season(season)
    water_norm = normalize_water(water)

    # Get real weather data for the location
    weather_data = None
    try:
        weather_data = get_weather_forecast(
            district, village=village, block=block, state=state, days=3
        )
        if weather_data and weather_data.get("current", {}).get("temperature"):
            temperature = weather_data["current"]["temperature"]
    except Exception:
        pass

    # If no temperature provided, use a default based on season
    if temperature is None:
        temperature = 24.0 if season_norm == "rabi" else 30.0

    # Get rain probability for the next 2 days
    rain_probability = 0
    if weather_data and weather_data.get("daily"):
        rain_probability = weather_data["daily"][0].get("precip_probability", 0)

    scored = []

    for crop_name, crop in CROPS.items():
        score = 0.0
        reasons = []

        # Soil match (weight 30)
        if soil_norm in crop["soil_types"]:
            score += 30
            reasons.append(f"Suits {soil_norm} soil")
        else:
            score += 5
            reasons.append(f"Not ideal for {soil_norm} soil")

        # Season match (weight 25)
        if season_norm in crop["seasons"]:
            score += 25
            reasons.append(f"Good for {season_norm} season")
        else:
            score += 5
            reasons.append(f"Not the best {season_norm} season crop")

        # Water match (weight 20)
        water_need = crop["water_need"]
        if water_norm == water_need:
            score += 20
            reasons.append(f"Water need ({water_need}) matches your availability")
        elif water_norm == "high" and water_need == "medium":
            score += 15
            reasons.append("Can grow with your water availability")
        elif water_norm == "medium" and water_need == "low":
            score += 15
            reasons.append("Low water requirement — good for your area")
        elif water_norm == "low" and water_need == "medium":
            score += 8
            reasons.append("May need extra water in dry conditions")
        else:
            score += 5
            reasons.append(f"Needs {water_need} water")

        # Temperature match (weight 15)
        if crop["temp_min"] <= temperature <= crop["temp_max"]:
            score += 15
            reasons.append(f"Suitable for current temperature ({temperature:.0f}°C)")
        else:
            score += 5
            reasons.append("Temperature range may be challenging")

        # Rain probability bonus (weight 5)
        if rain_probability >= 60 and crop["water_need"] in ["medium", "high"]:
            score += 5
            reasons.append(f"Good rain expected ({rain_probability}%) — supports growth")
        elif rain_probability <= 20 and crop["water_need"] == "low":
            score += 5
            reasons.append(f"Dry conditions ({rain_probability}% rain) — suits low-water crop")

        # Market demand (weight 10)
        score += crop["market_demand"] * 10
        reasons.append(f"Market demand: {int(crop['market_demand'] * 100)}%")

        # Calculate seed quantity if area provided
        seed_quantity = None
        if area_acres and area_acres > 0:
            seed_rate = SEED_RATES.get(crop_name, 5.0)
            seed_quantity = round(seed_rate * area_acres, 1)

        scored.append(
            {
                "crop": crop_name,
                "score": round(score, 1),
                "reasons": reasons,
                "description": crop["description"],
                "duration_days": crop["duration_days"],
                "water_need": crop["water_need"],
                "seed_quantity": seed_quantity,
                "seed_unit": "kg" if seed_quantity else None,
                "area_acres": area_acres,
            }
        )

    # Sort by score descending
    scored.sort(key=lambda x: x["score"], reverse=True)

    # Take top N
    top = scored[:top_n]

    # Add rank
    for i, item in enumerate(top):
        item["rank"] = i + 1

    return {
        "district": district,
        "village": village or district,
        "season": season_norm,
        "soil": soil_norm,
        "water": water_norm,
        "temperature": temperature,
        "rain_probability": rain_probability,
        "area_acres": area_acres,
        "recommendations": top,
        "total_crops_evaluated": len(scored),
    }