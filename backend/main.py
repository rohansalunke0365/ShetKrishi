"""
Shetkrishi — Main FastAPI Application
NexBuildOn Hack 2026 | Problem Statement 7: Smart Agriculture

Run with: uvicorn main:app --reload
"""
import os
from datetime import datetime
from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from services.crop_recommendation import recommend_crops
from services.weather import get_weather_forecast, irrigation_advice
from services.fertilizer import get_fertilizer_advice
from services.disease_detection import predict_disease
from services.market_api import get_market_prices_with_distance
from services.nvidia_ai import chat_with_assistant
from data.market_prices import get_market_prices
from supabase_client import (
    get_profile, create_profile, update_profile,
    get_farms, create_farm, update_farm, delete_farm,
    get_crops, create_crop, update_crop, delete_crop,
    # New: Farmer Connect
    get_posts, create_post, update_post, delete_post,
    get_comments, create_comment, delete_comment, like_post,
    # New: Farm Economy
    get_expenses, create_expense, update_expense, delete_expense,
    get_revenues, create_revenue, update_revenue, delete_revenue,
    get_farm_summary,
    # New: Crop Comparison
    get_crop_comparison,
)

app = FastAPI(
    title="Shetkrishi API",
    description="AI-powered farming assistant — From Seed to Sale",
    version="5.0.0",
)

# Allow frontend to call the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve uploaded images
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")


@app.get("/")
def root():
    return {
        "app": "Shetkrishi",
        "tagline": "From Seed to Sale — Smarter Decisions for Every Farmer",
        "version": "5.0.0",
        "endpoints": [
            "/api/health",
            "/api/crop-recommendation",
            "/api/weather",
            "/api/irrigation",
            "/api/fertilizer",
            "/api/disease-detection",
            "/api/market-prices",
            "/api/market-prices-nearby",
            "/api/profile",
            "/api/farms",
            "/api/crops",
            "/api/posts",
            "/api/posts/{post_id}/comments",
            "/api/posts/{post_id}/like",
            "/api/expenses",
            "/api/revenues",
            "/api/farm-summary",
            "/api/crop-comparison",
        ],
    }


@app.get("/api/health")
def health():
    return {"status": "ok", "message": "Shetkrishi API is running"}


# ============ PROFILE ENDPOINTS ============

@app.get("/api/profile/{user_id}")
def profile_get(user_id: str):
    """Get user profile."""
    profile = get_profile(user_id)
    if profile is None:
        return JSONResponse(content={"error": "Profile not found"}, status_code=404)
    return JSONResponse(content=profile)


@app.post("/api/profile")
def profile_create(
    user_id: str = Form(...),
    name: str = Form(""),
    email: str = Form(""),
    language: str = Form("en"),
    state: str = Form(""),
    district: str = Form(""),
    block: str = Form(""),
    village: str = Form(""),
):
    """Create a new user profile."""
    result = create_profile(user_id, name, email, language, state, district, block, village)
    if result is None:
        return JSONResponse(content={"error": "Failed to create profile"}, status_code=400)
    return JSONResponse(content=result)


@app.put("/api/profile/{user_id}")
def profile_update(user_id: str, updates: dict):
    """Update user profile."""
    result = update_profile(user_id, updates)
    if result is None:
        return JSONResponse(content={"error": "Failed to update profile"}, status_code=400)
    return JSONResponse(content=result)


# ============ FARM ENDPOINTS ============

@app.get("/api/farms/{user_id}")
def farms_get(user_id: str):
    """Get all farms for a user."""
    farms = get_farms(user_id)
    if farms is None:
        farms = []
    return JSONResponse(content=farms)


@app.post("/api/farms")
def farm_create(
    user_id: str = Form(...),
    farm_name: str = Form("My Farm"),
    state: str = Form(""),
    district: str = Form(""),
    block: str = Form(""),
    village: str = Form(""),
    soil_type: str = Form("loamy"),
    water_availability: str = Form("medium"),
    area_acres: float = Form(None),
):
    """Create a new farm."""
    result = create_farm(
        user_id, farm_name, state, district, block, village,
        soil_type, water_availability, area_acres,
    )
    if result is None:
        return JSONResponse(content={"error": "Failed to create farm"}, status_code=400)
    return JSONResponse(content=result)


@app.put("/api/farms/{farm_id}")
def farm_update(farm_id: str, updates: dict):
    """Update farm details."""
    result = update_farm(farm_id, updates)
    if result is None:
        return JSONResponse(content={"error": "Failed to update farm"}, status_code=400)
    return JSONResponse(content=result)


@app.delete("/api/farms/{farm_id}")
def farm_delete(farm_id: str):
    """Delete a farm."""
    result = delete_farm(farm_id)
    return JSONResponse(content={"success": True})


# ============ CROP ENDPOINTS ============

@app.get("/api/crops/{user_id}")
def crops_get(user_id: str, farm_id: str = None):
    """Get all crops for a user."""
    crops = get_crops(user_id, farm_id)
    if crops is None:
        crops = []
    return JSONResponse(content=crops)


@app.post("/api/crops")
def crop_create(
    user_id: str = Form(...),
    farm_id: str = Form(...),
    crop_name: str = Form(...),
    variety: str = Form(""),
    planted_date: str = Form(""),
    expected_harvest_date: str = Form(""),
    crop_stage: str = Form("vegetative"),
    status: str = Form("active"),
    notes: str = Form(""),
):
    """Add a new crop to a farm."""
    result = create_crop(
        user_id, farm_id, crop_name, variety, planted_date,
        expected_harvest_date, crop_stage, status, notes,
    )
    if result is None:
        return JSONResponse(content={"error": "Failed to create crop"}, status_code=400)
    return JSONResponse(content=result)


@app.put("/api/crops/{crop_id}")
def crop_update(crop_id: str, updates: dict):
    """Update crop details."""
    result = update_crop(crop_id, updates)
    if result is None:
        return JSONResponse(content={"error": "Failed to update crop"}, status_code=400)
    return JSONResponse(content=result)


@app.delete("/api/crops/{crop_id}")
def crop_delete(crop_id: str):
    """Delete a crop."""
    result = delete_crop(crop_id)
    return JSONResponse(content={"success": True})


# ============ EXISTING FEATURES ============

@app.get("/api/crop-recommendation")
def crop_recommendation(
    district: str = "",
    season: str = "rabi",
    soil: str = "loamy",
    water: str = "medium",
    temperature: float = None,
    village: str = "",
    block: str = "",
    state: str = "",
    area_acres: float = None,
):
    """Recommend best crops based on location, season, soil, and water."""
    result = recommend_crops(
        district=district,
        season=season,
        soil=soil,
        water=water,
        temperature=temperature,
        village=village,
        block=block,
        state=state,
        area_acres=area_acres,
    )
    return JSONResponse(content=result)


@app.get("/api/weather")
def weather(
    district: str = "nashik",
    days: int = 5,
    village: str = "",
    block: str = "",
    state: str = "",
):
    """Get weather forecast for a district or village."""
    result = get_weather_forecast(district, village=village, block=block, state=state, days=days)
    return JSONResponse(content=result)


@app.get("/api/irrigation")
def irrigation(
    district: str = "nashik",
    crop: str = "onion",
    crop_stage: str = "vegetative",
    days_since_irrigation: int = 3,
    soil_moisture: str = "normal",
    village: str = "",
    block: str = "",
    state: str = "",
):
    """Get irrigation advice based on weather and crop stage."""
    result = irrigation_advice(
        district=district,
        crop=crop,
        crop_stage=crop_stage,
        days_since_irrigation=days_since_irrigation,
        soil_moisture=soil_moisture,
        village=village,
        block=block,
        state=state,
    )
    return JSONResponse(content=result)


@app.get("/api/fertilizer")
def fertilizer(
    crop: str = "tomato",
    stage: str = "vegetative",
    nitrogen: float = None,
    phosphorus: float = None,
    potassium: float = None,
    ph: float = None,
    soil_type: str = "",
    district: str = "",
    state: str = "",
):
    """Get fertilizer advice. Optional soil report values."""
    soil_report = None
    if any(v is not None for v in [nitrogen, phosphorus, potassium, ph]):
        soil_report = {
            "nitrogen": nitrogen,
            "phosphorus": phosphorus,
            "potassium": potassium,
            "ph": ph,
        }
    result = get_fertilizer_advice(
        crop=crop,
        stage=stage,
        soil_report=soil_report,
        soil_type=soil_type,
        district=district,
        state=state,
    )
    return JSONResponse(content=result)


@app.post("/api/disease-detection")
async def disease_detection(
    file: UploadFile = File(...),
    crop: str = Form("tomato"),
    language: str = Form("en"),
):
    """Detect crop disease from a leaf image upload."""
    image_bytes = await file.read()
    result = predict_disease(image_bytes, crop=crop, language=language)
    return JSONResponse(content=result)


@app.get("/api/market-prices")
def market_prices(crop: str = "onion"):
    """Get market prices and best selling opportunity for a crop."""
    result = get_market_prices(crop)
    return JSONResponse(content=result)


@app.get("/api/market-prices-nearby")
def market_prices_nearby(
    crop: str = "onion",
    district: str = "",
    state: str = "",
    village: str = "",
    block: str = "",
):
    """
    Get market prices with distance, hamali, and transport costs.
    Uses live AGMARKNET data when available.
    """
    result = get_market_prices_with_distance(
        crop_name=crop,
        user_district=district,
        user_state=state,
        user_village=village,
        user_block=block,
    )
    return JSONResponse(content=result)


# ============ FARMER CONNECT (Social Platform) ============

@app.get("/api/posts")
def posts_get(
    user_id: str = "",
    post_type: str = "",
    limit: int = 50,
    village: str = "",
    block: str = "",
    district: str = "",
    state: str = "",
    search: str = "",
    sort: str = "latest",
):
    """Get posts. Optionally filter by type, location, search, and sort."""
    result = get_posts(
        user_id=user_id,
        post_type=post_type,
        limit=limit,
        village=village,
        block=block,
        district=district,
        state=state,
        search=search,
        sort=sort,
    )
    if result is None:
        result = []
    return JSONResponse(content=result)


@app.post("/api/posts")
async def post_create(
    user_id: str = Form(...),
    post_type: str = Form("crop_update"),
    title: str = Form(""),
    content: str = Form(""),
    crop_name: str = Form(""),
    disease_name: str = Form(""),
    symptoms: str = Form(""),
    image_url: str = Form(""),
    location: str = Form(""),
    village: str = Form(""),
    block: str = Form(""),
    district: str = Form(""),
    state: str = Form(""),
    image: UploadFile = File(None),
):
    """Create a new post (crop update, disease, discussion, tip)."""
    # If image is uploaded but no image_url provided, save it to disk and use a local URL
    if image is not None and not image_url:
        try:
            import os
            os.makedirs("uploads", exist_ok=True)
            image_bytes = await image.read()
            filename = f"post_{datetime.now().strftime('%Y%m%d%H%M%S')}_{image.filename.replace(' ', '_')}"
            filepath = os.path.join("uploads", filename)
            with open(filepath, "wb") as f:
                f.write(image_bytes)
            image_url = f"/uploads/{filename}"
        except Exception as e:
            print(f"Image save error: {e}")

    result = create_post(
        user_id, post_type, title, content,
        crop_name, disease_name, symptoms, image_url, location,
        village, block, district, state,
    )
    if result is None:
        return JSONResponse(content={"error": "Failed to create post"}, status_code=400)
    return JSONResponse(content=result)


@app.put("/api/posts/{post_id}")
def post_update(post_id: str, updates: dict):
    """Update a post."""
    result = update_post(post_id, updates)
    if result is None:
        return JSONResponse(content={"error": "Failed to update post"}, status_code=400)
    return JSONResponse(content=result)


@app.delete("/api/posts/{post_id}")
def post_delete(post_id: str, user_id: str = ""):
    """Delete a post. Optionally verifies ownership with user_id."""
    result = delete_post(post_id, user_id)
    if result is None:
        return JSONResponse(content={"error": "Permission denied or post not found"}, status_code=403)
    return JSONResponse(content={"success": True})


@app.get("/api/posts/{post_id}/comments")
def comments_get(post_id: str):
    """Get comments for a post."""
    result = get_comments(post_id)
    if result is None:
        result = []
    return JSONResponse(content=result)


@app.post("/api/posts/{post_id}/comments")
def comment_create(
    post_id: str,
    user_id: str = Form(...),
    content: str = Form(...),
):
    """Add a comment to a post."""
    result = create_comment(post_id, user_id, content)
    if result is None:
        return JSONResponse(content={"error": "Failed to add comment"}, status_code=400)
    return JSONResponse(content=result)


@app.delete("/api/comments/{comment_id}")
def comment_delete(comment_id: str, user_id: str = ""):
    """Delete a comment. Optionally verifies ownership with user_id."""
    result = delete_comment(comment_id, user_id)
    if result is None:
        return JSONResponse(content={"error": "Permission denied or comment not found"}, status_code=403)
    return JSONResponse(content={"success": True})


@app.post("/api/posts/{post_id}/like")
def post_like(post_id: str, user_id: str = Form(...)):
    """Like a post."""
    result = like_post(post_id, user_id)
    if result is None:
        return JSONResponse(content={"error": "Failed to like post"}, status_code=400)
    return JSONResponse(content=result)


# ============ FARM ECONOMY (Profit/Loss) ============

@app.get("/api/expenses/{user_id}")
def expenses_get(user_id: str, farm_id: str = None, crop_id: str = None):
    """Get all expenses for a user."""
    result = get_expenses(user_id, farm_id, crop_id)
    if result is None:
        result = []
    return JSONResponse(content=result)


@app.post("/api/expenses")
def expense_create(
    user_id: str = Form(...),
    farm_id: str = Form(""),
    crop_id: str = Form(""),
    item_name: str = Form(...),
    category: str = Form("other"),
    amount: float = Form(...),
    date: str = Form(""),
    notes: str = Form(""),
):
    """Add a new expense."""
    result = create_expense(user_id, farm_id, crop_id, item_name, category, amount, date, notes)
    if result is None:
        return JSONResponse(content={"error": "Failed to create expense"}, status_code=400)
    return JSONResponse(content=result)


@app.put("/api/expenses/{expense_id}")
def expense_update(expense_id: str, updates: dict):
    """Update an expense."""
    result = update_expense(expense_id, updates)
    if result is None:
        return JSONResponse(content={"error": "Failed to update expense"}, status_code=400)
    return JSONResponse(content=result)


@app.delete("/api/expenses/{expense_id}")
def expense_delete(expense_id: str):
    """Delete an expense."""
    result = delete_expense(expense_id)
    return JSONResponse(content={"success": True})


@app.get("/api/revenues/{user_id}")
def revenues_get(user_id: str, farm_id: str = None, crop_id: str = None):
    """Get all revenues for a user."""
    result = get_revenues(user_id, farm_id, crop_id)
    if result is None:
        result = []
    return JSONResponse(content=result)


@app.post("/api/revenues")
def revenue_create(
    user_id: str = Form(...),
    farm_id: str = Form(""),
    crop_id: str = Form(""),
    quantity: float = Form(...),
    unit: str = Form("quintal"),
    price_per_unit: float = Form(...),
    date: str = Form(""),
    notes: str = Form(""),
):
    """Add a new revenue entry."""
    result = create_revenue(user_id, farm_id, crop_id, quantity, unit, price_per_unit, date, notes)
    if result is None:
        return JSONResponse(content={"error": "Failed to create revenue"}, status_code=400)
    return JSONResponse(content=result)


@app.put("/api/revenues/{revenue_id}")
def revenue_update(revenue_id: str, updates: dict):
    """Update a revenue entry."""
    result = update_revenue(revenue_id, updates)
    if result is None:
        return JSONResponse(content={"error": "Failed to update revenue"}, status_code=400)
    return JSONResponse(content=result)


@app.delete("/api/revenues/{revenue_id}")
def revenue_delete(revenue_id: str):
    """Delete a revenue entry."""
    result = delete_revenue(revenue_id)
    return JSONResponse(content={"success": True})


@app.get("/api/farm-summary/{user_id}")
def farm_summary(user_id: str, farm_id: str = None):
    """Get farm summary with total expenses, revenue, profit/loss, and ROI."""
    result = get_farm_summary(user_id, farm_id)
    if result is None:
        return JSONResponse(content={"error": "Failed to get farm summary"}, status_code=400)
    return JSONResponse(content=result)


# ============ SMART CROP PROFIT COMPARISON ============

@app.get("/api/crop-comparison/{user_id}")
def crop_comparison(user_id: str):
    """Compare crop profits to recommend the best crop for the current season."""
    result = get_crop_comparison(user_id)
    if result is None:
        return JSONResponse(content={"error": "Failed to get crop comparison"}, status_code=400)
    return JSONResponse(content=result)


# ============ AI ASSISTANT ============

@app.post("/api/ai-assistant/chat")
def ai_assistant_chat(
    message: str = Form(...),
    language: str = Form("en"),
    user_id: str = Form(""),
):
    """
    Chat with the Shetkrishi AI assistant.
    Can respond in any language (Hindi, Marathi, English, etc.)
    """
    # Build user context from profile if available
    context = None
    if user_id:
        profile = get_profile(user_id)
        if profile:
            context = {
                "name": profile.get("name", ""),
                "district": profile.get("district", ""),
                "state": profile.get("state", ""),
                "village": profile.get("village", ""),
                "block": profile.get("block", ""),
                "soil_type": profile.get("soil_type", ""),
                "water_availability": profile.get("water_availability", ""),
            }
            if profile.get("language"):
                language = profile.get("language", language)

            # Get farms for area info
            farms = get_farms(user_id)
            if farms:
                farm = farms[0]
                context["area_acres"] = farm.get("area_acres", "")
                if not context.get("soil_type"):
                    context["soil_type"] = farm.get("soil_type", "")
                if not context.get("water_availability"):
                    context["water_availability"] = farm.get("water_availability", "")

            # Get crops
            crops = get_crops(user_id)
            if crops:
                context["crops"] = [c.get("crop_name", "") for c in crops]
                context["crop_stages"] = [c.get("crop_stage", "") for c in crops]

            # Get weather for context
            try:
                weather = get_weather_forecast(
                    profile.get("district", ""),
                    village=profile.get("village", ""),
                    block=profile.get("block", ""),
                    state=profile.get("state", ""),
                    days=1,
                )
                if weather:
                    context["weather"] = f"{weather['current']['temperature']}°C, {weather['current']['weather']}, rain probability {weather['daily'][0]['precip_probability']}%"
            except Exception:
                pass

    # Try NVIDIA AI first
    try:
        response = chat_with_assistant(message=message, language=language, context=context)
        if response:
            return JSONResponse(content={"response": response, "model": "NVIDIA AI (meta/llama-3.1-8b-instruct)"})
    except Exception as e:
        print(f"AI assistant error: {e}")

    # Fallback response
    return JSONResponse(content={
        "response": "I'm having trouble connecting to my AI brain right now. Please try again in a moment.",
        "model": "Fallback",
    }, status_code=200)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)