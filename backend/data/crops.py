"""
Crop knowledge base for FarmSathi.
Contains crop suitability data used by the recommendation engine.
"""

# Crop database: each crop has soil preferences, season, water needs,
# temperature range, and typical growing duration.
CROPS = {
    "Onion": {
        "soil_types": ["black", "loamy", "alluvial"],
        "seasons": ["rabi", "kharif"],
        "water_need": "medium",  # low / medium / high
        "temp_min": 13,
        "temp_max": 24,
        "duration_days": 120,
        "market_demand": 0.9,
        "description": "Suits black/loamy soil, moderate water, good market demand.",
    },
    "Wheat": {
        "soil_types": ["alluvial", "loamy", "black"],
        "seasons": ["rabi"],
        "water_need": "medium",
        "temp_min": 10,
        "temp_max": 25,
        "duration_days": 120,
        "market_demand": 0.85,
        "description": "Cool-season crop, ideal for alluvial soil with medium water.",
    },
    "Maize": {
        "soil_types": ["loamy", "alluvial", "sandy"],
        "seasons": ["kharif", "rabi"],
        "water_need": "medium",
        "temp_min": 18,
        "temp_max": 32,
        "duration_days": 100,
        "market_demand": 0.8,
        "description": "Grows fast, tolerates varied soils, medium water need.",
    },
    "Rice": {
        "soil_types": ["clay", "alluvial"],
        "seasons": ["kharif"],
        "water_need": "high",
        "temp_min": 20,
        "temp_max": 35,
        "duration_days": 130,
        "market_demand": 0.9,
        "description": "Needs high water and clay/alluvial soil, kharif season.",
    },
    "Cotton": {
        "soil_types": ["black", "loamy"],
        "seasons": ["kharif"],
        "water_need": "medium",
        "temp_min": 21,
        "temp_max": 35,
        "duration_days": 160,
        "market_demand": 0.75,
        "description": "Black soil preferred, warm climate, medium water.",
    },
    "Sugarcane": {
        "soil_types": ["loamy", "clay", "alluvial"],
        "seasons": ["kharif", "rabi"],
        "water_need": "high",
        "temp_min": 20,
        "temp_max": 38,
        "duration_days": 330,
        "market_demand": 0.85,
        "description": "Long-duration crop, high water need, warm climate.",
    },
    "Tomato": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["rabi", "kharif"],
        "water_need": "medium",
        "temp_min": 15,
        "temp_max": 30,
        "duration_days": 90,
        "market_demand": 0.95,
        "description": "High market demand, medium water, loamy soil best.",
    },
    "Potato": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["rabi"],
        "water_need": "medium",
        "temp_min": 10,
        "temp_max": 25,
        "duration_days": 90,
        "market_demand": 0.9,
        "description": "Cool-season crop, loose loamy soil, medium water.",
    },
    "Groundnut": {
        "soil_types": ["sandy", "loamy", "black"],
        "seasons": ["kharif", "rabi"],
        "water_need": "low",
        "temp_min": 20,
        "temp_max": 35,
        "duration_days": 110,
        "market_demand": 0.7,
        "description": "Low water need, sandy/loamy soil, warm climate.",
    },
    "Soybean": {
        "soil_types": ["black", "loamy"],
        "seasons": ["kharif"],
        "water_need": "medium",
        "temp_min": 20,
        "temp_max": 32,
        "duration_days": 100,
        "market_demand": 0.75,
        "description": "Kharif crop, black/loamy soil, medium water.",
    },
    "Chilli": {
        "soil_types": ["loamy", "black", "alluvial"],
        "seasons": ["rabi", "kharif"],
        "water_need": "medium",
        "temp_min": 18,
        "temp_max": 32,
        "duration_days": 110,
        "market_demand": 0.85,
        "description": "Good market value, medium water, warm climate.",
    },
    "Mustard": {
        "soil_types": ["loamy", "alluvial", "sandy"],
        "seasons": ["rabi"],
        "water_need": "low",
        "temp_min": 10,
        "temp_max": 25,
        "duration_days": 110,
        "market_demand": 0.8,
        "description": "Rabi oilseed, low water, cool climate.",
    },
    "Grapes": {
        "soil_types": ["loamy", "sandy", "black", "red"],
        "seasons": ["rabi", "zaid"],
        "water_need": "medium",
        "temp_min": 15,
        "temp_max": 35,
        "duration_days": 180,
        "market_demand": 0.95,
        "description": "High-value fruit crop, needs well-drained soil, warm climate.",
    },
    "Pomegranate": {
        "soil_types": ["loamy", "sandy", "black", "red"],
        "seasons": ["rabi", "kharif"],
        "water_need": "low",
        "temp_min": 15,
        "temp_max": 38,
        "duration_days": 210,
        "market_demand": 0.9,
        "description": "Drought-tolerant fruit, low water need, suits semi-arid regions.",
    },
    "Banana": {
        "soil_types": ["loamy", "alluvial", "clay"],
        "seasons": ["kharif", "rabi"],
        "water_need": "high",
        "temp_min": 20,
        "temp_max": 35,
        "duration_days": 300,
        "market_demand": 0.9,
        "description": "High water need, tropical fruit, alluvial/loamy soil best.",
    },
    "Tur (Arhar)": {
        "soil_types": ["loamy", "black", "alluvial"],
        "seasons": ["kharif"],
        "water_need": "low",
        "temp_min": 18,
        "temp_max": 35,
        "duration_days": 150,
        "market_demand": 0.85,
        "description": "Pulse crop, low water need, good for rainfed areas.",
    },
    "Gram (Chickpea)": {
        "soil_types": ["loamy", "black", "alluvial"],
        "seasons": ["rabi"],
        "water_need": "low",
        "temp_min": 10,
        "temp_max": 30,
        "duration_days": 110,
        "market_demand": 0.85,
        "description": "Rabi pulse, low water, cool climate, nitrogen-fixing.",
    },
    "Jowar (Sorghum)": {
        "soil_types": ["black", "loamy", "sandy"],
        "seasons": ["kharif", "rabi"],
        "water_need": "low",
        "temp_min": 15,
        "temp_max": 38,
        "duration_days": 100,
        "market_demand": 0.7,
        "description": "Drought-tolerant cereal, low water, suits dry regions.",
    },
    "Bajra (Pearl Millet)": {
        "soil_types": ["sandy", "loamy", "black"],
        "seasons": ["kharif"],
        "water_need": "low",
        "temp_min": 20,
        "temp_max": 40,
        "duration_days": 90,
        "market_demand": 0.7,
        "description": "Drought-resistant, low water, ideal for arid regions.",
    },
    "Turmeric": {
        "soil_types": ["loamy", "alluvial", "clay"],
        "seasons": ["kharif"],
        "water_need": "high",
        "temp_min": 20,
        "temp_max": 35,
        "duration_days": 240,
        "market_demand": 0.9,
        "description": "High-value spice, needs high water and rich soil.",
    },
    "Ginger": {
        "soil_types": ["loamy", "alluvial", "sandy"],
        "seasons": ["kharif"],
        "water_need": "high",
        "temp_min": 20,
        "temp_max": 32,
        "duration_days": 240,
        "market_demand": 0.85,
        "description": "Spice crop, high water need, well-drained loamy soil.",
    },
    "Cabbage": {
        "soil_types": ["loamy", "alluvial", "sandy"],
        "seasons": ["rabi"],
        "water_need": "medium",
        "temp_min": 10,
        "temp_max": 25,
        "duration_days": 90,
        "market_demand": 0.8,
        "description": "Cool-season vegetable, medium water, good market demand.",
    },
    "Cauliflower": {
        "soil_types": ["loamy", "alluvial", "sandy"],
        "seasons": ["rabi"],
        "water_need": "medium",
        "temp_min": 10,
        "temp_max": 25,
        "duration_days": 100,
        "market_demand": 0.8,
        "description": "Cool-season vegetable, medium water, loamy soil best.",
    },
    "Brinjal (Eggplant)": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["kharif", "rabi"],
        "water_need": "medium",
        "temp_min": 18,
        "temp_max": 35,
        "duration_days": 120,
        "market_demand": 0.85,
        "description": "Warm-season vegetable, medium water, good market value.",
    },
    "Okra (Bhindi)": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["kharif", "rabi"],
        "water_need": "medium",
        "temp_min": 20,
        "temp_max": 38,
        "duration_days": 80,
        "market_demand": 0.8,
        "description": "Fast-growing vegetable, warm climate, medium water.",
    },
    "Coriander": {
        "soil_types": ["loamy", "alluvial", "sandy"],
        "seasons": ["rabi", "kharif"],
        "water_need": "medium",
        "temp_min": 15,
        "temp_max": 30,
        "duration_days": 60,
        "market_demand": 0.75,
        "description": "Quick-growing herb, medium water, good for small farms.",
    },
    "Fenugreek (Methi)": {
        "soil_types": ["loamy", "alluvial", "sandy"],
        "seasons": ["rabi", "kharif"],
        "water_need": "low",
        "temp_min": 10,
        "temp_max": 30,
        "duration_days": 60,
        "market_demand": 0.7,
        "description": "Fast-growing leafy vegetable, low water, cool climate.",
    },
    "Moong (Green Gram)": {
        "soil_types": ["loamy", "sandy", "black"],
        "seasons": ["kharif", "zaid"],
        "water_need": "low",
        "temp_min": 20,
        "temp_max": 35,
        "duration_days": 75,
        "market_demand": 0.8,
        "description": "Short-duration pulse, low water, nitrogen-fixing.",
    },
    "Urad (Black Gram)": {
        "soil_types": ["loamy", "black", "alluvial"],
        "seasons": ["kharif", "rabi"],
        "water_need": "low",
        "temp_min": 20,
        "temp_max": 35,
        "duration_days": 90,
        "market_demand": 0.8,
        "description": "Pulse crop, low water, good for rainfed areas.",
    },
    "Sunflower": {
        "soil_types": ["loamy", "sandy", "black"],
        "seasons": ["rabi", "kharif"],
        "water_need": "medium",
        "temp_min": 15,
        "temp_max": 35,
        "duration_days": 100,
        "market_demand": 0.75,
        "description": "Oilseed crop, medium water, well-drained soil.",
    },
    "Safflower": {
        "soil_types": ["black", "loamy", "sandy"],
        "seasons": ["rabi"],
        "water_need": "low",
        "temp_min": 10,
        "temp_max": 30,
        "duration_days": 130,
        "market_demand": 0.7,
        "description": "Drought-tolerant oilseed, low water, cool climate.",
    },
    "Apple": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["rabi"],
        "water_need": "medium",
        "temp_min": 5,
        "temp_max": 25,
        "duration_days": 200,
        "market_demand": 0.9,
        "description": "Temperate fruit, needs cold winters, medium water.",
    },
    "Citrus (Orange/Lemon)": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["rabi", "kharif"],
        "water_need": "medium",
        "temp_min": 15,
        "temp_max": 35,
        "duration_days": 300,
        "market_demand": 0.9,
        "description": "Fruit crop, medium water, well-drained soil.",
    },
    "Strawberry": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["rabi"],
        "water_need": "medium",
        "temp_min": 10,
        "temp_max": 25,
        "duration_days": 120,
        "market_demand": 0.85,
        "description": "High-value fruit, cool climate, medium water.",
    },
    "Peach": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["rabi"],
        "water_need": "medium",
        "temp_min": 5,
        "temp_max": 30,
        "duration_days": 180,
        "market_demand": 0.8,
        "description": "Temperate fruit, needs cold winters, medium water.",
    },
    "Pepper (Bell)": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["rabi", "kharif"],
        "water_need": "medium",
        "temp_min": 15,
        "temp_max": 30,
        "duration_days": 100,
        "market_demand": 0.85,
        "description": "High-value vegetable, medium water, warm climate.",
    },
    "Raspberry": {
        "soil_types": ["loamy", "sandy", "alluvial"],
        "seasons": ["rabi"],
        "water_need": "medium",
        "temp_min": 5,
        "temp_max": 25,
        "duration_days": 150,
        "market_demand": 0.75,
        "description": "Temperate fruit, cool climate, medium water.",
    },
}

# Soil type aliases for user-friendly matching
SOIL_ALIASES = {
    "black": ["black", "regur", "black soil"],
    "loamy": ["loamy", "loam", "loamy soil"],
    "alluvial": ["alluvial", "alluvial soil"],
    "clay": ["clay", "clayey", "clay soil"],
    "sandy": ["sandy", "sand", "sandy soil"],
    "red": ["red", "red soil"],
    "laterite": ["laterite", "laterite soil"],
}

# Season aliases
SEASON_ALIASES = {
    "rabi": ["rabi", "winter", "october", "november", "december", "january", "february", "march"],
    "kharif": ["kharif", "monsoon", "june", "july", "august", "september", "october"],
    "zaid": ["zaid", "summer", "april", "may", "june"],
}

# Water availability levels
WATER_LEVELS = ["low", "medium", "high"]

# Common districts -> state mapping for weather lookups
DISTRICT_STATE = {
    "nashik": "Maharashtra",
    "pune": "Maharashtra",
    "nagpur": "Maharashtra",
    "amravati": "Maharashtra",
    "aurangabad": "Maharashtra",
    "jalgaon": "Maharashtra",
    "sangli": "Maharashtra",
    "kolhapur": "Maharashtra",
    "solapur": "Maharashtra",
    "ahmednagar": "Maharashtra",
    "ludhiana": "Punjab",
    "amritsar": "Punjab",
    "patiala": "Punjab",
    "jaipur": "Rajasthan",
    "jodhpur": "Rajasthan",
    "kota": "Rajasthan",
    "udaipur": "Rajasthan",
    "lucknow": "Uttar Pradesh",
    "kanpur": "Uttar Pradesh",
    "varanasi": "Uttar Pradesh",
    "agra": "Uttar Pradesh",
    "meerut": "Uttar Pradesh",
    "indore": "Madhya Pradesh",
    "bhopal": "Madhya Pradesh",
    "gwalior": "Madhya Pradesh",
    "jabalpur": "Madhya Pradesh",
    "hyderabad": "Telangana",
    "warangal": "Telangana",
    "vijayawada": "Andhra Pradesh",
    "guntur": "Andhra Pradesh",
    "kurnool": "Andhra Pradesh",
    "bengaluru": "Karnataka",
    "mysuru": "Karnataka",
    "hubli": "Karnataka",
    "belgaum": "Karnataka",
    "coimbatore": "Tamil Nadu",
    "madurai": "Tamil Nadu",
    "salem": "Tamil Nadu",
    "trichy": "Tamil Nadu",
    "patna": "Bihar",
    "gaya": "Bihar",
    "muzaffarpur": "Bihar",
    "ranchi": "Jharkhand",
    "dhanbad": "Jharkhand",
    "kolkata": "West Bengal",
    "bardhaman": "West Bengal",
    "guwahati": "Assam",
    "bhubaneswar": "Odisha",
    "cuttack": "Odisha",
    "surat": "Gujarat",
    "rajkot": "Gujarat",
    "ahmedabad": "Gujarat",
    "vadodara": "Gujarat",
    "dehradun": "Uttarakhand",
    "haridwar": "Uttarakhand",
    "chandigarh": "Chandigarh",
    "delhi": "Delhi",
    "new delhi": "Delhi",
}

# Approximate coordinates for major districts (lat, lon)
DISTRICT_COORDS = {
    "nashik": (19.9975, 73.7898),
    "pune": (18.5204, 73.8567),
    "nagpur": (21.1458, 79.0882),
    "amravati": (20.9374, 77.7799),
    "aurangabad": (19.8762, 75.3433),
    "jalgaon": (21.0077, 75.5626),
    "sangli": (16.8524, 74.5815),
    "kolhapur": (16.7050, 74.2433),
    "solapur": (17.6599, 75.9064),
    "ahmednagar": (19.0948, 74.7380),
    "ludhiana": (30.9010, 75.8573),
    "amritsar": (31.6340, 74.8723),
    "patiala": (30.3398, 76.3869),
    "jaipur": (26.9124, 75.7873),
    "jodhpur": (26.2389, 73.0243),
    "kota": (25.2138, 75.8648),
    "udaipur": (24.5854, 73.7125),
    "lucknow": (26.8467, 80.9462),
    "kanpur": (26.4499, 80.3319),
    "varanasi": (25.3176, 82.9739),
    "agra": (27.1767, 78.0081),
    "meerut": (28.9845, 77.7064),
    "indore": (22.7196, 75.8577),
    "bhopal": (23.2599, 77.4126),
    "gwalior": (26.2183, 78.1828),
    "jabalpur": (23.1815, 79.9864),
    "hyderabad": (17.3850, 78.4867),
    "warangal": (17.9689, 79.5941),
    "vijayawada": (16.5062, 80.6480),
    "guntur": (16.3067, 80.4365),
    "kurnool": (15.8281, 78.0373),
    "bengaluru": (12.9716, 77.5946),
    "mysuru": (12.2958, 76.6394),
    "hubli": (15.3647, 75.1240),
    "belgaum": (15.8497, 74.4977),
    "coimbatore": (11.0168, 76.9558),
    "madurai": (9.9252, 78.1198),
    "salem": (11.6643, 78.1460),
    "trichy": (10.7905, 78.7047),
    "patna": (25.5941, 85.1376),
    "gaya": (24.7914, 85.0002),
    "muzaffarpur": (26.1225, 85.3905),
    "ranchi": (23.3441, 85.3096),
    "dhanbad": (23.7957, 86.4304),
    "kolkata": (22.5726, 88.3639),
    "bardhaman": (23.2324, 87.8610),
    "guwahati": (26.1445, 91.7362),
    "bhubaneswar": (20.2961, 85.8245),
    "cuttack": (20.4625, 85.8828),
    "surat": (21.1702, 72.8311),
    "rajkot": (22.3039, 70.8022),
    "ahmedabad": (23.0225, 72.5714),
    "vadodara": (22.3072, 73.1812),
    "dehradun": (30.3165, 78.0322),
    "haridwar": (29.9457, 78.1642),
    "chandigarh": (30.7333, 76.7794),
    "delhi": (28.7041, 77.1025),
    "new delhi": (28.6139, 77.2090),
}

# Default coordinates for unknown districts (India center)
DEFAULT_COORDS = (22.9734, 78.6569)


def normalize_soil(soil_input: str) -> str:
    """Normalize user soil input to a canonical soil type."""
    if not soil_input:
        return "loamy"
    soil_input = soil_input.strip().lower()
    for canonical, aliases in SOIL_ALIASES.items():
        if soil_input in aliases or soil_input == canonical:
            return canonical
    # Fuzzy match: check if any alias is contained in input
    for canonical, aliases in SOIL_ALIASES.items():
        for alias in aliases:
            if alias in soil_input or soil_input in alias:
                return canonical
    return "loamy"


def normalize_season(season_input: str) -> str:
    """Normalize user season input to a canonical season."""
    if not season_input:
        return "rabi"
    season_input = season_input.strip().lower()
    for canonical, aliases in SEASON_ALIASES.items():
        if season_input in aliases or season_input == canonical:
            return canonical
    return "rabi"


def normalize_water(water_input: str) -> str:
    """Normalize water availability input."""
    if not water_input:
        return "medium"
    water_input = water_input.strip().lower()
    if water_input in WATER_LEVELS:
        return water_input
    if water_input in ["low", "less", "scarce", "limited"]:
        return "low"
    if water_input in ["high", "plenty", "abundant", "good"]:
        return "high"
    return "medium"


def get_district_coords(district: str):
    """Get coordinates for a district name."""
    if not district:
        return DEFAULT_COORDS
    district = district.strip().lower()
    if district in DISTRICT_COORDS:
        return DISTRICT_COORDS[district]
    # Try partial match
    for name, coords in DISTRICT_COORDS.items():
        if name in district or district in name:
            return coords
    return DEFAULT_COORDS


def get_district_state(district: str) -> str:
    """Get state for a district name."""
    if not district:
        return "India"
    district = district.strip().lower()
    if district in DISTRICT_STATE:
        return DISTRICT_STATE[district]
    for name, state in DISTRICT_STATE.items():
        if name in district or district in name:
            return state
    return "India"
