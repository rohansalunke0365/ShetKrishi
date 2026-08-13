"""
Market price data for FarmSathi.
Static representative data for Indian mandis (APMC markets).
In a production version, this would be replaced with live API data.
"""

# Representative mandi prices per quintal (₹/quintal)
# Based on typical APMC price ranges in India
MARKET_PRICES = {
    "onion": [
        {"name": "Lasalgaon APMC", "state": "Maharashtra", "price_per_quintal": 2650, "transport_cost": 200, "charges": 50},
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 2400, "transport_cost": 150, "charges": 40},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 2300, "transport_cost": 300, "charges": 60},
        {"name": "Mumbai APMC", "state": "Maharashtra", "price_per_quintal": 2600, "transport_cost": 400, "charges": 70},
        {"name": "Aurangabad APMC", "state": "Maharashtra", "price_per_quintal": 2200, "transport_cost": 250, "charges": 50},
    ],
    "wheat": [
        {"name": "Ludhiana Mandi", "state": "Punjab", "price_per_quintal": 2300, "transport_cost": 150, "charges": 40},
        {"name": "Amritsar Mandi", "state": "Punjab", "price_per_quintal": 2250, "transport_cost": 180, "charges": 45},
        {"name": "Kanpur Mandi", "state": "Uttar Pradesh", "price_per_quintal": 2200, "transport_cost": 200, "charges": 50},
        {"name": "Indore Mandi", "state": "Madhya Pradesh", "price_per_quintal": 2350, "transport_cost": 220, "charges": 45},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 2450, "transport_cost": 350, "charges": 60},
    ],
    "maize": [
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 1950, "transport_cost": 150, "charges": 40},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 1900, "transport_cost": 300, "charges": 55},
        {"name": "Hyderabad Market", "state": "Telangana", "price_per_quintal": 2050, "transport_cost": 250, "charges": 50},
        {"name": "Bhopal Mandi", "state": "Madhya Pradesh", "price_per_quintal": 2000, "transport_cost": 200, "charges": 45},
    ],
    "rice": [
        {"name": "Kolkata Market", "state": "West Bengal", "price_per_quintal": 2800, "transport_cost": 200, "charges": 50},
        {"name": "Vijayawada Market", "state": "Andhra Pradesh", "price_per_quintal": 2900, "transport_cost": 180, "charges": 45},
        {"name": "Patna Market", "state": "Bihar", "price_per_quintal": 2750, "transport_cost": 150, "charges": 40},
        {"name": "Ludhiana Mandi", "state": "Punjab", "price_per_quintal": 2950, "transport_cost": 250, "charges": 55},
    ],
    "cotton": [
        {"name": "Amravati APMC", "state": "Maharashtra", "price_per_quintal": 6800, "transport_cost": 150, "charges": 60},
        {"name": "Nagpur APMC", "state": "Maharashtra", "price_per_quintal": 6700, "transport_cost": 180, "charges": 60},
        {"name": "Rajkot Market", "state": "Gujarat", "price_per_quintal": 7100, "transport_cost": 250, "charges": 70},
        {"name": "Guntur Market", "state": "Andhra Pradesh", "price_per_quintal": 6900, "transport_cost": 280, "charges": 65},
    ],
    "sugarcane": [
        {"name": "Kolhapur Sugar Market", "state": "Maharashtra", "price_per_quintal": 320, "transport_cost": 30, "charges": 10},
        {"name": "Nashik Sugar Market", "state": "Maharashtra", "price_per_quintal": 310, "transport_cost": 40, "charges": 10},
        {"name": "Meerut Market", "state": "Uttar Pradesh", "price_per_quintal": 330, "transport_cost": 50, "charges": 12},
    ],
    "tomato": [
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 1800, "transport_cost": 200, "charges": 45},
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 1700, "transport_cost": 150, "charges": 40},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 2000, "transport_cost": 350, "charges": 60},
        {"name": "Hyderabad Market", "state": "Telangana", "price_per_quintal": 1900, "transport_cost": 300, "charges": 55},
    ],
    "potato": [
        {"name": "Agra Mandi", "state": "Uttar Pradesh", "price_per_quintal": 1400, "transport_cost": 150, "charges": 40},
        {"name": "Kanpur Mandi", "state": "Uttar Pradesh", "price_per_quintal": 1350, "transport_cost": 180, "charges": 40},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 1600, "transport_cost": 400, "charges": 60},
        {"name": "Kolkata Market", "state": "West Bengal", "price_per_quintal": 1450, "transport_cost": 250, "charges": 45},
    ],
    "groundnut": [
        {"name": "Rajkot Market", "state": "Gujarat", "price_per_quintal": 6200, "transport_cost": 200, "charges": 60},
        {"name": "Jodhpur Market", "state": "Rajasthan", "price_per_quintal": 5900, "transport_cost": 220, "charges": 55},
        {"name": "Hyderabad Market", "state": "Telangana", "price_per_quintal": 6100, "transport_cost": 250, "charges": 60},
    ],
    "soybean": [
        {"name": "Indore Mandi", "state": "Madhya Pradesh", "price_per_quintal": 5100, "transport_cost": 150, "charges": 50},
        {"name": "Bhopal Mandi", "state": "Madhya Pradesh", "price_per_quintal": 5000, "transport_cost": 180, "charges": 50},
        {"name": "Amravati APMC", "state": "Maharashtra", "price_per_quintal": 4900, "transport_cost": 120, "charges": 45},
    ],
    "chilli": [
        {"name": "Guntur Market", "state": "Andhra Pradesh", "price_per_quintal": 14500, "transport_cost": 200, "charges": 80},
        {"name": "Warangal Market", "state": "Telangana", "price_per_quintal": 14000, "transport_cost": 180, "charges": 70},
        {"name": "Jalgaon APMC", "state": "Maharashtra", "price_per_quintal": 13500, "transport_cost": 150, "charges": 70},
    ],
    "mustard": [
        {"name": "Jaipur Mandi", "state": "Rajasthan", "price_per_quintal": 5800, "transport_cost": 150, "charges": 50},
        {"name": "Jodhpur Market", "state": "Rajasthan", "price_per_quintal": 5750, "transport_cost": 180, "charges": 50},
        {"name": "Kanpur Mandi", "state": "Uttar Pradesh", "price_per_quintal": 5700, "transport_cost": 200, "charges": 55},
    ],
    "grapes": [
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 8500, "transport_cost": 150, "charges": 60},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 8200, "transport_cost": 200, "charges": 60},
        {"name": "Sangli APMC", "state": "Maharashtra", "price_per_quintal": 8000, "transport_cost": 180, "charges": 55},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 9000, "transport_cost": 400, "charges": 70},
        {"name": "Hyderabad Market", "state": "Telangana", "price_per_quintal": 8700, "transport_cost": 350, "charges": 65},
    ],
    "pomegranate": [
        {"name": "Solapur APMC", "state": "Maharashtra", "price_per_quintal": 12000, "transport_cost": 150, "charges": 70},
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 11500, "transport_cost": 180, "charges": 70},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 13000, "transport_cost": 400, "charges": 80},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 13500, "transport_cost": 500, "charges": 80},
    ],
    "banana": [
        {"name": "Jalgaon APMC", "state": "Maharashtra", "price_per_quintal": 2800, "transport_cost": 120, "charges": 40},
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 2700, "transport_cost": 150, "charges": 40},
        {"name": "Chennai Market", "state": "Tamil Nadu", "price_per_quintal": 3200, "transport_cost": 350, "charges": 50},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 3000, "transport_cost": 300, "charges": 50},
    ],
    "tur": [
        {"name": "Latur APMC", "state": "Maharashtra", "price_per_quintal": 7500, "transport_cost": 150, "charges": 50},
        {"name": "Akola APMC", "state": "Maharashtra", "price_per_quintal": 7400, "transport_cost": 120, "charges": 50},
        {"name": "Gulbarga Market", "state": "Karnataka", "price_per_quintal": 7600, "transport_cost": 200, "charges": 55},
        {"name": "Indore Mandi", "state": "Madhya Pradesh", "price_per_quintal": 7300, "transport_cost": 250, "charges": 55},
    ],
    "gram": [
        {"name": "Indore Mandi", "state": "Madhya Pradesh", "price_per_quintal": 5200, "transport_cost": 150, "charges": 45},
        {"name": "Jaipur Mandi", "state": "Rajasthan", "price_per_quintal": 5100, "transport_cost": 180, "charges": 45},
        {"name": "Kanpur Mandi", "state": "Uttar Pradesh", "price_per_quintal": 5000, "transport_cost": 200, "charges": 50},
        {"name": "Akola APMC", "state": "Maharashtra", "price_per_quintal": 5300, "transport_cost": 120, "charges": 45},
    ],
    "jowar": [
        {"name": "Solapur APMC", "state": "Maharashtra", "price_per_quintal": 3200, "transport_cost": 100, "charges": 35},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 3100, "transport_cost": 150, "charges": 35},
        {"name": "Hyderabad Market", "state": "Telangana", "price_per_quintal": 3300, "transport_cost": 200, "charges": 40},
        {"name": "Jaipur Mandi", "state": "Rajasthan", "price_per_quintal": 3000, "transport_cost": 250, "charges": 40},
    ],
    "bajra": [
        {"name": "Jaipur Mandi", "state": "Rajasthan", "price_per_quintal": 2400, "transport_cost": 100, "charges": 30},
        {"name": "Jodhpur Market", "state": "Rajasthan", "price_per_quintal": 2350, "transport_cost": 120, "charges": 30},
        {"name": "Ahmedabad Market", "state": "Gujarat", "price_per_quintal": 2500, "transport_cost": 200, "charges": 35},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 2450, "transport_cost": 180, "charges": 35},
    ],
    "turmeric": [
        {"name": "Nizamabad Market", "state": "Telangana", "price_per_quintal": 18000, "transport_cost": 150, "charges": 80},
        {"name": "Erode Market", "state": "Tamil Nadu", "price_per_quintal": 18500, "transport_cost": 200, "charges": 80},
        {"name": "Sangli APMC", "state": "Maharashtra", "price_per_quintal": 17500, "transport_cost": 120, "charges": 75},
        {"name": "Guntur Market", "state": "Andhra Pradesh", "price_per_quintal": 17800, "transport_cost": 180, "charges": 75},
    ],
    "ginger": [
        {"name": "Kochi Market", "state": "Kerala", "price_per_quintal": 15000, "transport_cost": 200, "charges": 70},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 14500, "transport_cost": 250, "charges": 70},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 14000, "transport_cost": 150, "charges": 65},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 15500, "transport_cost": 400, "charges": 75},
    ],
    "cabbage": [
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 1200, "transport_cost": 100, "charges": 30},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 1150, "transport_cost": 150, "charges": 30},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 1400, "transport_cost": 300, "charges": 40},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 1300, "transport_cost": 350, "charges": 40},
    ],
    "cauliflower": [
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 1500, "transport_cost": 100, "charges": 35},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 1450, "transport_cost": 150, "charges": 35},
        {"name": "Kanpur Mandi", "state": "Uttar Pradesh", "price_per_quintal": 1400, "transport_cost": 200, "charges": 35},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 1600, "transport_cost": 350, "charges": 40},
    ],
    "brinjal": [
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 1800, "transport_cost": 100, "charges": 35},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 1750, "transport_cost": 150, "charges": 35},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 2000, "transport_cost": 300, "charges": 40},
        {"name": "Kolkata Market", "state": "West Bengal", "price_per_quintal": 1900, "transport_cost": 250, "charges": 40},
    ],
    "okra": [
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 2500, "transport_cost": 100, "charges": 40},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 2400, "transport_cost": 150, "charges": 40},
        {"name": "Ahmedabad Market", "state": "Gujarat", "price_per_quintal": 2600, "transport_cost": 200, "charges": 45},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 2700, "transport_cost": 350, "charges": 45},
    ],
    "coriander": [
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 3500, "transport_cost": 100, "charges": 40},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 3400, "transport_cost": 150, "charges": 40},
        {"name": "Jaipur Mandi", "state": "Rajasthan", "price_per_quintal": 3600, "transport_cost": 200, "charges": 45},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 3800, "transport_cost": 350, "charges": 45},
    ],
    "fenugreek": [
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 2800, "transport_cost": 100, "charges": 35},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 2700, "transport_cost": 150, "charges": 35},
        {"name": "Jaipur Mandi", "state": "Rajasthan", "price_per_quintal": 2900, "transport_cost": 200, "charges": 40},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 3000, "transport_cost": 350, "charges": 40},
    ],
    "moong": [
        {"name": "Akola APMC", "state": "Maharashtra", "price_per_quintal": 8500, "transport_cost": 120, "charges": 50},
        {"name": "Indore Mandi", "state": "Madhya Pradesh", "price_per_quintal": 8400, "transport_cost": 150, "charges": 50},
        {"name": "Jaipur Mandi", "state": "Rajasthan", "price_per_quintal": 8300, "transport_cost": 180, "charges": 50},
        {"name": "Gulbarga Market", "state": "Karnataka", "price_per_quintal": 8600, "transport_cost": 200, "charges": 55},
    ],
    "urad": [
        {"name": "Akola APMC", "state": "Maharashtra", "price_per_quintal": 8200, "transport_cost": 120, "charges": 50},
        {"name": "Indore Mandi", "state": "Madhya Pradesh", "price_per_quintal": 8100, "transport_cost": 150, "charges": 50},
        {"name": "Gulbarga Market", "state": "Karnataka", "price_per_quintal": 8300, "transport_cost": 200, "charges": 55},
        {"name": "Jaipur Mandi", "state": "Rajasthan", "price_per_quintal": 8000, "transport_cost": 180, "charges": 50},
    ],
    "sunflower": [
        {"name": "Gulbarga Market", "state": "Karnataka", "price_per_quintal": 5500, "transport_cost": 150, "charges": 45},
        {"name": "Akola APMC", "state": "Maharashtra", "price_per_quintal": 5400, "transport_cost": 120, "charges": 45},
        {"name": "Indore Mandi", "state": "Madhya Pradesh", "price_per_quintal": 5600, "transport_cost": 180, "charges": 50},
        {"name": "Jaipur Mandi", "state": "Rajasthan", "price_per_quintal": 5300, "transport_cost": 200, "charges": 45},
    ],
    "safflower": [
        {"name": "Solapur APMC", "state": "Maharashtra", "price_per_quintal": 4800, "transport_cost": 100, "charges": 40},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 4700, "transport_cost": 150, "charges": 40},
        {"name": "Akola APMC", "state": "Maharashtra", "price_per_quintal": 4900, "transport_cost": 120, "charges": 40},
        {"name": "Gulbarga Market", "state": "Karnataka", "price_per_quintal": 5000, "transport_cost": 200, "charges": 45},
    ],
    "apple": [
        {"name": "Shimla Market", "state": "Himachal Pradesh", "price_per_quintal": 12000, "transport_cost": 150, "charges": 70},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 13000, "transport_cost": 400, "charges": 75},
        {"name": "Mumbai APMC", "state": "Maharashtra", "price_per_quintal": 13500, "transport_cost": 500, "charges": 80},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 12500, "transport_cost": 450, "charges": 75},
    ],
    "citrus": [
        {"name": "Nagpur APMC", "state": "Maharashtra", "price_per_quintal": 4500, "transport_cost": 100, "charges": 40},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 4400, "transport_cost": 150, "charges": 40},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 5000, "transport_cost": 350, "charges": 45},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 4800, "transport_cost": 300, "charges": 45},
    ],
    "strawberry": [
        {"name": "Mahabaleshwar Market", "state": "Maharashtra", "price_per_quintal": 15000, "transport_cost": 100, "charges": 70},
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 14500, "transport_cost": 150, "charges": 70},
        {"name": "Mumbai APMC", "state": "Maharashtra", "price_per_quintal": 16000, "transport_cost": 250, "charges": 75},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 15500, "transport_cost": 300, "charges": 75},
    ],
    "peach": [
        {"name": "Shimla Market", "state": "Himachal Pradesh", "price_per_quintal": 10000, "transport_cost": 150, "charges": 60},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 11000, "transport_cost": 400, "charges": 65},
        {"name": "Mumbai APMC", "state": "Maharashtra", "price_per_quintal": 11500, "transport_cost": 500, "charges": 70},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 10500, "transport_cost": 450, "charges": 65},
    ],
    "pepper": [
        {"name": "Pune APMC", "state": "Maharashtra", "price_per_quintal": 3500, "transport_cost": 150, "charges": 45},
        {"name": "Nashik APMC", "state": "Maharashtra", "price_per_quintal": 3400, "transport_cost": 100, "charges": 45},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 3800, "transport_cost": 300, "charges": 50},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 3700, "transport_cost": 350, "charges": 50},
    ],
    "raspberry": [
        {"name": "Shimla Market", "state": "Himachal Pradesh", "price_per_quintal": 18000, "transport_cost": 150, "charges": 80},
        {"name": "Delhi Azadpur Mandi", "state": "Delhi", "price_per_quintal": 19000, "transport_cost": 400, "charges": 85},
        {"name": "Mumbai APMC", "state": "Maharashtra", "price_per_quintal": 20000, "transport_cost": 500, "charges": 90},
        {"name": "Bengaluru Market", "state": "Karnataka", "price_per_quintal": 18500, "transport_cost": 450, "charges": 85},
    ],
}

# Crop aliases for matching user input
CROP_ALIASES = {
    "onion": ["onion", "kanda", "pyaaz"],
    "wheat": ["wheat", "gehu"],
    "maize": ["maize", "corn", "makkai"],
    "rice": ["rice", "chawal", "paddy"],
    "cotton": ["cotton", "kapas"],
    "sugarcane": ["sugarcane", "ganna", "sugar cane"],
    "tomato": ["tomato", "tamatar"],
    "potato": ["potato", "aloo", "alu"],
    "groundnut": ["groundnut", "peanut", "moongphali"],
    "soybean": ["soybean", "soya"],
    "chilli": ["chilli", "chili", "mirchi"],
    "mustard": ["mustard", "sarson", "rai"],
    "grapes": ["grapes", "grape", "angoor"],
    "pomegranate": ["pomegranate", "anar", "pomogranate"],
    "banana": ["banana", "kela"],
    "tur": ["tur", "arhar", "toor", "pigeon pea"],
    "gram": ["gram", "chana", "chickpea"],
    "jowar": ["jowar", "sorghum", "jola"],
    "bajra": ["bajra", "bajra", "pearl millet"],
    "turmeric": ["turmeric", "haldi"],
    "ginger": ["ginger", "adrak"],
    "cabbage": ["cabbage", "patta gobi"],
    "cauliflower": ["cauliflower", "phool gobi"],
    "brinjal": ["brinjal", "eggplant", "baingan"],
    "okra": ["okra", "bhindi", "lady finger"],
    "coriander": ["coriander", "dhania"],
    "fenugreek": ["fenugreek", "methi"],
    "moong": ["moong", "green gram", "mung"],
    "urad": ["urad", "black gram", "urd"],
    "sunflower": ["sunflower", "surajmukhi"],
    "safflower": ["safflower", "kusum"],
    "apple": ["apple", "seb"],
    "citrus": ["citrus", "orange", "lemon", "nimbu", "santra"],
    "strawberry": ["strawberry", "strawberries"],
    "peach": ["peach", "aadoo"],
    "pepper": ["pepper", "bell pepper", "capsicum", "shimla mirch"],
    "raspberry": ["raspberry", "raspberries"],
}


def normalize_crop(crop_name: str) -> str:
    """Normalize crop name to a canonical key."""
    if not crop_name:
        return "onion"
    crop_name = crop_name.strip().lower()
    for canonical, aliases in CROP_ALIASES.items():
        if crop_name in aliases or crop_name == canonical:
            return canonical
    return "onion"


def get_market_prices(crop_name: str):
    """
    Get market prices for a crop across nearby markets.

    Returns list of markets with net value calculated.
    """
    key = normalize_crop(crop_name)
    markets = MARKET_PRICES.get(key, MARKET_PRICES["onion"])

    results = []
    for market in markets:
        net_value = (
            market["price_per_quintal"]
            - market["transport_cost"]
            - market["charges"]
        )
        results.append(
            {
                "name": market["name"],
                "state": market["state"],
                "price_per_quintal": market["price_per_quintal"],
                "transport_cost": market["transport_cost"],
                "charges": market["charges"],
                "net_value_per_quintal": net_value,
            }
        )

    # Sort by net value descending
    results.sort(key=lambda x: x["net_value_per_quintal"], reverse=True)

    # Rank markets
    for i, market in enumerate(results):
        market["rank"] = i + 1

    return {
        "crop": key,
        "markets": results,
        "best_market": results[0] if results else None,
        "note": "Prices are representative APMC data. We use reported market data — we don't decide prices.",
    }