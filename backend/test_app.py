"""Quick test script for FarmSathi backend."""
import sys
import os

# Ensure we can import from backend directory
sys.path.insert(0, os.path.dirname(__file__))

# Force UTF-8 output for Windows console
if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

print("=== Testing FarmSathi Backend ===\n")

# Test 1: Import main app
try:
    from main import app
    print("[PASS] FastAPI app imported successfully")
    api_routes = [r.path for r in app.routes if r.path.startswith("/api")]
    print(f"   API routes: {api_routes}")
except Exception as e:
    print(f"[FAIL] Failed to import app: {e}")
    sys.exit(1)

# Test 2: Crop recommendation
try:
    from services.crop_recommendation import recommend_crops
    result = recommend_crops(district="Nashik", season="rabi", soil="black", water="medium")
    top = result["recommendations"][0]
    print(f"[PASS] Crop Recommendation: {top['crop']} (score: {top['score']})")
except Exception as e:
    print(f"[FAIL] Crop Recommendation failed: {e}")

# Test 3: Market prices
try:
    from data.market_prices import get_market_prices
    result = get_market_prices("onion")
    print(f"[PASS] Market Prices: Best = {result['best_market']['name']} (Rs {result['best_market']['net_value_per_quintal']}/q)")
except Exception as e:
    print(f"[FAIL] Market Prices failed: {e}")

# Test 4: Fertilizer
try:
    from services.fertilizer import get_fertilizer_advice
    result = get_fertilizer_advice("Tomato", "flowering")
    print(f"[PASS] Fertilizer: {result['recommended_fertilizer']}")
except Exception as e:
    print(f"[FAIL] Fertilizer failed: {e}")

# Test 5: Disease detection (fallback)
try:
    from services.disease_detection import _predict_fallback
    result = _predict_fallback("tomato")
    print(f"[PASS] Disease Detection (fallback): {result['disease']} ({result['confidence']}%)")
except Exception as e:
    print(f"[FAIL] Disease Detection failed: {e}")

# Test 6: Weather (may fail offline, uses fallback)
try:
    from services.weather import get_weather_forecast
    result = get_weather_forecast("Nashik", days=2)
    print(f"[PASS] Weather: {result['current']['temperature']}C, {result['current']['weather']}")
except Exception as e:
    print(f"[FAIL] Weather failed: {e}")

# Test 7: Irrigation advice
try:
    from services.weather import irrigation_advice
    result = irrigation_advice(
        district="Nashik",
        crop="Onion",
        crop_stage="vegetative",
        days_since_irrigation=3,
        soil_moisture="normal",
    )
    print(f"[PASS] Irrigation: {result['action']} - {result['advice'][:60]}...")
except Exception as e:
    print(f"[FAIL] Irrigation failed: {e}")

print("\n=== All tests complete ===")
