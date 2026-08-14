"""
Real-time Market Price Service for FarmSathi.
Fetches live mandi prices from AGMARKNET (data.gov.in) API.
Calculates distance, hamali charges, and transport costs.
Supports village-level geocoding for accurate nearby market distances.
"""
import os
import requests
import math
import time
from datetime import datetime

from data.crops import get_district_coords, DEFAULT_COORDS
from services.weather import geocode_location

# data.gov.in API key - use env var
DATA_GOV_API_KEY = os.environ.get("DATA_GOV_API_KEY", "YOUR_DATA_GOV_API_KEY")
AGMARKNET_RESOURCE = "9ef84268-d588-465a-a308-a864a43d0070"
AGMARKNET_URL = f"https://api.data.gov.in/resource/{AGMARKNET_RESOURCE}"

# Market coordinates for distance calculation (approximate)
MARKET_COORDS = {
    "Lasalgaon": (20.1407, 74.2300),
    "Nashik": (19.9975, 73.7898),
    "Pune": (18.5204, 73.8567),
    "Mumbai": (19.0760, 72.8777),
    "Aurangabad": (19.8762, 75.3433),
    "Nagpur": (21.1458, 79.0882),
    "Amravati": (20.9374, 77.7799),
    "Jalgaon": (21.0077, 75.5626),
    "Kolhapur": (16.7050, 74.2433),
    "Sangli": (16.8524, 74.5815),
    "Solapur": (17.6599, 75.9064),
    "Ahmednagar": (19.0948, 74.7380),
    "Ludhiana": (30.9010, 75.8573),
    "Amritsar": (31.6340, 74.8723),
    "Kanpur": (26.4499, 80.3319),
    "Indore": (22.7196, 75.8577),
    "Bhopal": (23.2599, 77.4126),
    "Delhi": (28.7041, 77.1025),
    "Jaipur": (26.9124, 75.7873),
    "Jodhpur": (26.2389, 73.0243),
    "Kolkata": (22.5726, 88.3639),
    "Hyderabad": (17.3850, 78.4867),
    "Bengaluru": (12.9716, 77.5946),
    "Chennai": (13.0827, 80.2707),
    "Patna": (25.5941, 85.1376),
    "Rajkot": (22.3039, 70.8022),
    "Ahmedabad": (23.0225, 72.5714),
    "Vijayawada": (16.5062, 80.6480),
    "Guntur": (16.3067, 80.4365),
    "Warangal": (17.9689, 79.5941),
    "Gaya": (24.7914, 85.0002),
    "Meerut": (28.9845, 77.7064),
    "Agra": (27.1767, 78.0081),
    "Varanasi": (25.3176, 82.9739),
    "Dehradun": (30.3165, 78.0322),
    "Guwahati": (26.1445, 91.7362),
    "Bhubaneswar": (20.2961, 85.8245),
    "Cuttack": (20.4625, 85.8828),
    "Surat": (21.1702, 72.8311),
    "Vadodara": (22.3072, 73.1812),
    "Coimbatore": (11.0168, 76.9558),
    "Madurai": (9.9252, 78.1198),
    "Salem": (11.6643, 78.1460),
    "Trichy": (10.7905, 78.7047),
    "Ranchi": (23.3441, 85.3096),
    "Dhanbad": (23.7957, 86.4304),
    "Bardhaman": (23.2324, 87.8610),
    "Hubli": (15.3647, 75.1240),
    "Belgaum": (15.8497, 74.4977),
    "Mysuru": (12.2958, 76.6394),
    "Kurnool": (15.8281, 78.0373),
    "Gwalior": (26.2183, 78.1828),
    "Jabalpur": (23.1815, 79.9864),
    "Kota": (25.2138, 75.8648),
    "Udaipur": (24.5854, 73.7125),
    "Patiala": (30.3398, 76.3869),
    "Chandigarh": (30.7333, 76.7794),
    "Haridwar": (29.9457, 78.1642),
    "Muzaffarpur": (26.1225, 85.3905),
}

# Hamali charges per quintal (₹) by state
HAMALI_CHARGES = {
    "Maharashtra": 15,
    "Punjab": 12,
    "Uttar Pradesh": 10,
    "Madhya Pradesh": 10,
    "Rajasthan": 12,
    "Gujarat": 12,
    "Karnataka": 10,
    "Telangana": 10,
    "Andhra Pradesh": 10,
    "Tamil Nadu": 10,
    "West Bengal": 8,
    "Bihar": 8,
    "Delhi": 15,
    "Haryana": 12,
    "Odisha": 8,
    "Assam": 8,
    "Jharkhand": 8,
    "Uttarakhand": 10,
    "Chhattisgarh": 10,
    "Kerala": 10,
    "Goa": 12,
    "Puducherry": 10,
}

# Transport cost per km per quintal (₹)
TRANSPORT_RATE_PER_KM = 2.5


def haversine_distance(lat1, lon1, lat2, lon2):
    """Calculate distance between two coordinates in km."""
    R = 6371  # Earth radius in km
    lat1, lon1, lat2, lon2 = map(math.radians, [lat1, lon1, lat2, lon2])
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    a = math.sin(dlat / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2) ** 2
    c = 2 * math.asin(math.sqrt(a))
    return R * c


def get_market_coords(market_name: str):
    """Get approximate coordinates for a market."""
    market_lower = market_name.lower()
    for name, coords in MARKET_COORDS.items():
        if name.lower() in market_lower or market_lower in name.lower():
            return coords
    return DEFAULT_COORDS


def fetch_live_prices(crop_name: str, state: str = None, limit: int = 20):
    """
    Fetch live mandi prices from AGMARKNET API.

    Returns list of market price records.
    """
    params = {
        "api-key": DATA_GOV_API_KEY,
        "format": "json",
        "limit": limit,
    }

    # Add state filter if provided
    if state:
        params["filters[state]"] = state

    # Try to match crop name to AGMARKNET commodity
    commodity = _map_crop_to_commodity(crop_name)
    if commodity:
        params["filters[commodity]"] = commodity

    try:
        response = requests.get(AGMARKNET_URL, params=params, timeout=15)
        response.raise_for_status()
        data = response.json()

        records = data.get("records", [])
        if not records:
            return []

        prices = []
        for record in records:
            try:
                price = float(record.get("modal_price", 0) or 0)
                if price <= 0:
                    continue
                prices.append({
                    "market_name": record.get("market", ""),
                    "state": record.get("state", ""),
                    "district": record.get("district", ""),
                    "commodity": record.get("commodity", ""),
                    "price_per_quintal": price,
                    "arrival_date": record.get("arrival_date", ""),
                })
            except (ValueError, TypeError):
                continue

        return prices
    except requests.RequestException as e:
        print(f"AGMARKNET API error: {e}")
        return []


def _map_crop_to_commodity(crop_name: str) -> str:
    """Map FarmSathi crop name to AGMARKNET commodity name."""
    mapping = {
        "onion": "Onion",
        "wheat": "Wheat",
        "maize": "Maize",
        "rice": "Paddy",
        "cotton": "Cotton",
        "sugarcane": "Sugarcane",
        "tomato": "Tomato",
        "potato": "Potato",
        "groundnut": "Groundnut",
        "soybean": "Soyabean",
        "chilli": "Chilli",
        "mustard": "Mustard",
        "grapes": "Grapes",
        "pomegranate": "Pomegranate",
        "banana": "Banana",
        "tur": "Tur/Arhar",
        "gram": "Gram",
        "jowar": "Jowar",
        "bajra": "Bajra",
        "turmeric": "Turmeric",
        "ginger": "Ginger",
        "cabbage": "Cabbage",
        "cauliflower": "Cauliflower",
        "brinjal": "Brinjal",
        "okra": "Bhindi",
        "coriander": "Coriander",
        "fenugreek": "Methi",
        "moong": "Moong",
        "urad": "Urad",
        "sunflower": "Sunflower",
        "safflower": "Safflower",
        "apple": "Apple",
        "citrus": "Orange",
        "strawberry": "Strawberry",
        "peach": "Peach",
        "pepper": "Capsicum",
        "raspberry": "Raspberry",
    }
    return mapping.get(crop_name.lower(), "")


def get_market_prices_with_distance(
    crop_name: str,
    user_district: str = "",
    user_state: str = "",
    user_village: str = "",
    user_block: str = "",
):
    """
    Get market prices with distance, hamali, and transport costs.

    Uses live AGMARKNET data if available, falls back to static data.
    Uses village-level geocoding for accurate distance calculation.
    """
    # Try live API first
    live_prices = fetch_live_prices(crop_name, state=user_state if user_state else None)

    if live_prices:
        return _process_live_prices(live_prices, crop_name, user_district, user_state, user_village, user_block)

    # Fallback to static data
    from data.market_prices import get_market_prices
    static = get_market_prices(crop_name)
    return _process_static_prices(static, crop_name, user_district, user_state, user_village, user_block)


def _get_user_coords(user_district, user_state, user_village, user_block):
    """Get user coordinates, preferring village-level geocoding."""
    if user_village or user_block:
        coords = geocode_location(user_village, user_block, user_district, user_state)
        if coords:
            return coords
    return get_district_coords(user_district) if user_district else DEFAULT_COORDS


def _process_live_prices(live_prices, crop_name, user_district, user_state, user_village, user_block):
    """Process live prices with distance and costs."""
    user_coords = _get_user_coords(user_district, user_state, user_village, user_block)

    results = []
    for price in live_prices:
        market_coords = get_market_coords(price["market_name"])
        distance = haversine_distance(
            user_coords[0], user_coords[1],
            market_coords[0], market_coords[1],
        )

        state = price.get("state", user_state or "Maharashtra")
        hamali = HAMALI_CHARGES.get(state, 10)
        transport = round(distance * TRANSPORT_RATE_PER_KM, 2)
        net_value = price["price_per_quintal"] - hamali - transport

        results.append({
            "name": price["market_name"],
            "state": state,
            "district": price.get("district", ""),
            "price_per_quintal": price["price_per_quintal"],
            "hamali_charges": hamali,
            "transport_cost": transport,
            "distance_km": round(distance, 1),
            "net_value_per_quintal": round(net_value, 2),
            "arrival_date": price.get("arrival_date", ""),
            "source": "AGMARKNET (live)",
        })

    # Keep only nearby markets (within 200 km) so the list isn't overwhelming
    nearby = [r for r in results if r["distance_km"] <= 200]
    if nearby:
        results = nearby

    # Sort by distance (nearest first)
    results.sort(key=lambda x: x["distance_km"])
    # Cap at top 15 nearest
    results = results[:15]

    # Rank by net value
    for i, market in enumerate(sorted(results, key=lambda x: x["net_value_per_quintal"], reverse=True)):
        market["rank"] = i + 1

    return {
        "crop": crop_name,
        "user_location": user_village or user_district or "Your area",
        "markets": results,
        "best_market": max(results, key=lambda x: x["net_value_per_quintal"]) if results else None,
        "nearest_market": results[0] if results else None,
        "source": "AGMARKNET (live)",
        "note": "Live prices from AGMARKNET. Net value = price - hamali - transport.",
    }


def _process_static_prices(static, crop_name, user_district, user_state, user_village, user_block):
    """Process static prices with distance and costs."""
    user_coords = _get_user_coords(user_district, user_state, user_village, user_block)

    results = []
    for market in static.get("markets", []):
        market_coords = get_market_coords(market["name"])
        distance = haversine_distance(
            user_coords[0], user_coords[1],
            market_coords[0], market_coords[1],
        )

        state = market.get("state", user_state or "Maharashtra")
        hamali = HAMALI_CHARGES.get(state, 10)
        # Use static charges if available, otherwise compute
        static_charges = market.get("charges", 0)
        hamali = static_charges if static_charges > 0 else hamali
        # Use static transport cost if available, otherwise compute from distance
        static_transport = market.get("transport_cost", 0)
        transport = static_transport if static_transport > 0 else round(distance * TRANSPORT_RATE_PER_KM, 2)
        net_value = market["price_per_quintal"] - hamali - transport

        results.append({
            "name": market["name"],
            "state": state,
            "district": market.get("district", ""),
            "price_per_quintal": market["price_per_quintal"],
            "hamali_charges": hamali,
            "transport_cost": round(transport, 2),
            "distance_km": round(distance, 1),
            "net_value_per_quintal": round(net_value, 2),
            "arrival_date": "",
            "source": "Static data (API unavailable)",
        })

    # Keep only nearby markets (within 200 km) so the list isn't overwhelming
    nearby = [r for r in results if r["distance_km"] <= 200]
    if nearby:
        results = nearby

    # Sort by distance
    results.sort(key=lambda x: x["distance_km"])
    # Cap at top 15 nearest
    results = results[:15]

    # Rank by net value
    for i, market in enumerate(sorted(results, key=lambda x: x["net_value_per_quintal"], reverse=True)):
        market["rank"] = i + 1

    return {
        "crop": crop_name,
        "user_location": user_village or user_district or "Your area",
        "markets": results,
        "best_market": max(results, key=lambda x: x["net_value_per_quintal"]) if results else None,
        "nearest_market": results[0] if results else None,
        "source": "Static data (API unavailable)",
        "note": "Net value = price - hamali - transport. Live AGMARKNET data will be used when available.",
    }