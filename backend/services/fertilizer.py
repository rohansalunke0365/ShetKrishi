"""
Fertilizer & Soil Guidance for FarmSathi.
Provides crop-stage based fertilizer recommendations.
Works with or without a soil report.
Uses simple language - no NPK jargon required.
"""
from data.crops import CROPS

# Crop-stage fertilizer guidance (general recommendations)
STAGE_GUIDANCE = {
    "germination": {
        "advice": "Apply a light dose of nitrogen (urea) to support early growth. Keep soil moist but not waterlogged.",
        "fertilizer": "DAP (Di-Ammonium Phosphate) at sowing, 20-25 kg/acre",
        "npk_ratio": "Low N, High P",
        "simple_advice": "At sowing time, mix DAP fertilizer into the soil. Keep the soil slightly moist.",
        "simple_fertilizer": "DAP - about 20-25 kg per acre",
    },
    "vegetative": {
        "advice": "Vegetative growth needs balanced nutrition. Apply nitrogen-rich fertilizer to promote leaf and stem growth.",
        "fertilizer": "Urea 20-25 kg/acre + DAP 15-20 kg/acre",
        "npk_ratio": "High N, Medium P, Medium K",
        "simple_advice": "Plants are growing leaves and stems now. Apply urea fertilizer to help them grow strong and green.",
        "simple_fertilizer": "Urea 20-25 kg + DAP 15-20 kg per acre",
    },
    "flowering": {
        "advice": "Flowering stage needs potash and phosphorus for flower and fruit development. Reduce nitrogen.",
        "fertilizer": "Potash (MOP) 15-20 kg/acre + SSP 20 kg/acre",
        "npk_ratio": "Low N, Medium P, High K",
        "simple_advice": "Plants are flowering now. Apply potash fertilizer to help flowers and fruits develop well. Reduce urea.",
        "simple_fertilizer": "Potash (MOP) 15-20 kg + SSP 20 kg per acre",
    },
    "maturity": {
        "advice": "Maturity stage: reduce nitrogen, maintain potassium for grain/fruit filling. Avoid excess water.",
        "fertilizer": "Potash (MOP) 10-15 kg/acre",
        "npk_ratio": "Low N, Low P, Medium K",
        "simple_advice": "Crops are filling grains/fruits now. Apply a small amount of potash. Don't over-water.",
        "simple_fertilizer": "Potash (MOP) 10-15 kg per acre",
    },
    "harvest": {
        "advice": "Harvest stage: stop fertilizer application. Prepare for harvest and post-harvest handling.",
        "fertilizer": "No fertilizer needed",
        "npk_ratio": "None",
        "simple_advice": "Stop applying fertilizer now. Focus on harvesting and storing your crop properly.",
        "simple_fertilizer": "No fertilizer needed",
    },
}

# Soil report interpretation (N, P, K in kg/ha, pH)
SOIL_LEVELS = {
    "nitrogen": {"low": 280, "medium": 420, "high": 560},
    "phosphorus": {"low": 15, "medium": 25, "high": 35},
    "potassium": {"low": 150, "medium": 250, "high": 350},
}

PH_LEVELS = {
    "acidic": 6.0,
    "neutral": 7.0,
    "alkaline": 8.0,
}

# Soil type based fertilizer guidance
SOIL_TYPE_GUIDANCE = {
    "black": {
        "description": "Black soil is rich and holds water well. It's great for cotton, soybean, and wheat.",
        "fertilizer_advice": "Black soil is naturally fertile. Use less nitrogen fertilizer. Add organic compost for best results.",
        "crops": ["Cotton", "Soybean", "Wheat", "Onion", "Gram (Chickpea)"],
    },
    "loamy": {
        "description": "Loamy soil is the best all-round soil. It holds water and nutrients well.",
        "fertilizer_advice": "Loamy soil is ideal for most crops. Use balanced fertilizer - a mix of urea, DAP, and potash.",
        "crops": ["Tomato", "Onion", "Wheat", "Maize", "Vegetables"],
    },
    "alluvial": {
        "description": "Alluvial soil is fertile and found near rivers. Good for most crops.",
        "fertilizer_advice": "Alluvial soil is naturally fertile. Use moderate fertilizer. Add organic matter to maintain soil health.",
        "crops": ["Rice", "Wheat", "Sugarcane", "Vegetables"],
    },
    "clay": {
        "description": "Clay soil holds a lot of water but drains slowly. Good for rice and sugarcane.",
        "fertilizer_advice": "Clay soil holds water well. Use less frequent but regular fertilizer. Improve drainage with raised beds.",
        "crops": ["Rice", "Sugarcane", "Turmeric", "Ginger"],
    },
    "sandy": {
        "description": "Sandy soil drains quickly and warms up fast. Needs more water and organic matter.",
        "fertilizer_advice": "Sandy soil loses nutrients quickly. Apply fertilizer in smaller amounts but more frequently. Add compost to improve water retention.",
        "crops": ["Groundnut", "Potato", "Onion", "Bajra (Pearl Millet)"],
    },
    "red": {
        "description": "Red soil is good for groundnut, millets, and some vegetables.",
        "fertilizer_advice": "Red soil may need extra phosphorus. Apply DAP and organic compost regularly.",
        "crops": ["Groundnut", "Jowar (Sorghum)", "Bajra (Pearl Millet)", "Grapes"],
    },
    "laterite": {
        "description": "Laterite soil is acidic and found in high-rainfall areas. Good for tea, coffee, and some fruits.",
        "fertilizer_advice": "Laterite soil is acidic. Add lime to raise pH. Use organic fertilizers and compost.",
        "crops": ["Grapes", "Pomegranate", "Citrus (Orange/Lemon)"],
    },
}


def normalize_stage(stage: str) -> str:
    """Normalize crop stage input."""
    if not stage:
        return "vegetative"
    stage = stage.strip().lower()
    if stage in ["germination", "sowing", "seedling", "early"]:
        return "germination"
    if stage in ["flowering", "flowering stage", "bloom"]:
        return "flowering"
    if stage in ["maturity", "ripening", "grain filling", "fruiting"]:
        return "maturity"
    if stage in ["harvest", "harvesting", "ready"]:
        return "harvest"
    return "vegetative"


def get_fertilizer_advice(
    crop: str,
    stage: str,
    soil_report: dict = None,
    soil_type: str = "",
    district: str = "",
    state: str = "",
):
    """
    Get fertilizer advice for a crop at a given stage.

    If soil_report is provided (N, P, K, pH), give personalized advice.
    Otherwise, give general crop-stage guidance with simple language.
    """
    stage_key = normalize_stage(stage)
    base = STAGE_GUIDANCE.get(stage_key, STAGE_GUIDANCE["vegetative"])

    result = {
        "crop": crop,
        "stage": stage_key,
        "has_soil_report": bool(soil_report),
        "general_advice": base["advice"],
        "recommended_fertilizer": base["fertilizer"],
        "npk_ratio": base["npk_ratio"],
        "simple_advice": base.get("simple_advice", base["advice"]),
        "simple_fertilizer": base.get("simple_fertilizer", base["fertilizer"]),
    }

    # Add soil type guidance
    if soil_type:
        soil_key = soil_type.strip().lower()
        if soil_key in SOIL_TYPE_GUIDANCE:
            soil_info = SOIL_TYPE_GUIDANCE[soil_key]
            result["soil_type_advice"] = soil_info["fertilizer_advice"]
            result["soil_type_description"] = soil_info["description"]
            result["soil_type_crops"] = soil_info["crops"]

    # If soil report provided, add personalized analysis
    if soil_report:
        n = soil_report.get("nitrogen")
        p = soil_report.get("phosphorus")
        k = soil_report.get("potassium")
        ph = soil_report.get("ph")

        analysis = []
        if n is not None:
            if n < SOIL_LEVELS["nitrogen"]["low"]:
                analysis.append("Nitrogen is LOW — increase nitrogen application.")
            elif n > SOIL_LEVELS["nitrogen"]["high"]:
                analysis.append("Nitrogen is HIGH — reduce nitrogen to avoid excess growth.")
            else:
                analysis.append("Nitrogen level is adequate.")

        if p is not None:
            if p < SOIL_LEVELS["phosphorus"]["low"]:
                analysis.append("Phosphorus is LOW — apply phosphate fertilizer (SSP/DAP).")
            elif p > SOIL_LEVELS["phosphorus"]["high"]:
                analysis.append("Phosphorus is HIGH — no additional phosphate needed.")
            else:
                analysis.append("Phosphorus level is adequate.")

        if k is not None:
            if k < SOIL_LEVELS["potassium"]["low"]:
                analysis.append("Potassium is LOW — apply potash (MOP).")
            elif k > SOIL_LEVELS["potassium"]["high"]:
                analysis.append("Potassium is HIGH — no additional potash needed.")
            else:
                analysis.append("Potassium level is adequate.")

        if ph is not None:
            if ph < PH_LEVELS["acidic"]:
                analysis.append("Soil is ACIDIC — consider adding lime to raise pH.")
            elif ph > PH_LEVELS["alkaline"]:
                analysis.append("Soil is ALKALINE — consider adding organic matter/gypsum.")
            else:
                analysis.append("Soil pH is near neutral — good for most crops.")

        result["soil_analysis"] = analysis
        result["personalized_advice"] = (
            "Based on your soil report: " + " ".join(analysis)
        )

    return result