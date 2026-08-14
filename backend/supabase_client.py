"""
Supabase client for Shetkrishi.
Handles database operations for profiles, farms, crops, market prices,
Farmer Connect (social posts), Farm Economy (expenses/revenues), and Crop Comparison.
"""
import os
import datetime
import requests

SUPABASE_URL = os.environ.get("SUPABASE_URL", "https://YOUR_PROJECT_REF.supabase.co")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "YOUR_SUPABASE_SECRET_KEY")
SUPABASE_REST_URL = f"{SUPABASE_URL}/rest/v1"

HEADERS = {
    "apikey": SUPABASE_KEY,
    "Authorization": f"Bearer {SUPABASE_KEY}",
    "Content-Type": "application/json",
    "Prefer": "return=representation",
}


def _request(method: str, table: str, params: dict = None, data: dict = None):
    """Make a request to Supabase REST API."""
    url = f"{SUPABASE_REST_URL}/{table}"
    headers = dict(HEADERS)
    if params:
        # Convert params to Supabase query format
        query_params = []
        for key, value in params.items():
            if isinstance(value, (list, tuple)):
                for v in value:
                    query_params.append(f"{key}=eq.{v}")
            else:
                query_params.append(f"{key}=eq.{value}")
        if query_params:
            url += "?" + "&".join(query_params)

    try:
        response = requests.request(method, url, headers=headers, json=data, timeout=10)
        if response.status_code in (200, 201):
            if not response.text.strip():
                return True  # Success with empty body (e.g. POST returning nothing)
            try:
                return response.json()
            except ValueError:
                return True
        elif response.status_code == 204:
            return []
        else:
            print(f"Supabase error {response.status_code}: {response.text}")
            return None
    except requests.RequestException as e:
        print(f"Supabase request failed: {e}")
        return None


def _count(table: str, params: dict = None):
    """Count rows in a table with filters. Returns int or 0."""
    url = f"{SUPABASE_REST_URL}/{table}"
    headers = {
        **dict(HEADERS),
        "Prefer": "count=exact",
        "Range": "0-0",
    }
    if params:
        query_params = []
        for key, value in params.items():
            if isinstance(value, (list, tuple)):
                for v in value:
                    query_params.append(f"{key}=eq.{v}")
            else:
                query_params.append(f"{key}=eq.{value}")
        if query_params:
            url += "?" + "&".join(query_params)

    try:
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code in (200, 201, 204):
            content_range = response.headers.get("content-range", "")
            # Format like "0-0/5" or "*/5"
            if "/" in content_range:
                total = content_range.split("/")[1]
                try:
                    return int(total)
                except ValueError:
                    pass
            return len(response.json()) if response.text.strip() else 0
        print(f"Supabase count error {response.status_code}: {response.text}")
        return 0
    except requests.RequestException as e:
        print(f"Supabase count request failed: {e}")
        return 0


# ============ PROFILES ============

def get_profile(user_id: str):
    """Get user profile by ID."""
    result = _request("GET", "profiles", params={"id": user_id})
    if result:
        return result[0] if result else None
    return None


def create_profile(user_id: str, name: str, email: str, language: str = "en",
                   state: str = "", district: str = "", block: str = "", village: str = ""):
    """Create a new user profile."""
    data = {
        "id": user_id,
        "name": name,
        "email": email,
        "language": language,
        "state": state,
        "district": district,
        "block": block,
        "village": village,
    }
    return _request("POST", "profiles", data=data)


def update_profile(user_id: str, updates: dict):
    """Update user profile."""
    return _request("PATCH", "profiles", params={"id": user_id}, data=updates)


# ============ FARMS ============

def get_farms(user_id: str):
    """Get all farms for a user."""
    return _request("GET", "farms", params={"user_id": user_id})


def create_farm(user_id: str, farm_name: str, state: str, district: str,
                block: str, village: str, soil_type: str, water_availability: str,
                area_acres: float = None):
    """Create a new farm."""
    data = {
        "user_id": user_id,
        "farm_name": farm_name,
        "state": state,
        "district": district,
        "block": block,
        "village": village,
        "soil_type": soil_type,
        "water_availability": water_availability,
        "area_acres": area_acres,
    }
    return _request("POST", "farms", data=data)


def update_farm(farm_id: str, updates: dict):
    """Update farm details."""
    return _request("PATCH", "farms", params={"id": farm_id}, data=updates)


def delete_farm(farm_id: str):
    """Delete a farm."""
    return _request("DELETE", "farms", params={"id": farm_id})


# ============ CROPS ============

def get_crops(user_id: str, farm_id: str = None):
    """Get all crops for a user, optionally filtered by farm."""
    params = {"user_id": user_id}
    if farm_id:
        params["farm_id"] = farm_id
    return _request("GET", "crops", params=params)


def create_crop(user_id: str, farm_id: str, crop_name: str, variety: str = "",
                planted_date: str = "", expected_harvest_date: str = "",
                crop_stage: str = "vegetative", status: str = "active", notes: str = ""):
    """Add a new crop to a farm."""
    data = {
        "user_id": user_id,
        "farm_id": farm_id,
        "crop_name": crop_name,
        "variety": variety,
        "planted_date": planted_date,
        "expected_harvest_date": expected_harvest_date,
        "crop_stage": crop_stage,
        "status": status,
        "notes": notes,
    }
    return _request("POST", "crops", data=data)


def update_crop(crop_id: str, updates: dict):
    """Update crop details."""
    return _request("PATCH", "crops", params={"id": crop_id}, data=updates)


def delete_crop(crop_id: str):
    """Delete a crop."""
    return _request("DELETE", "crops", params={"id": crop_id})


# ============ MARKET PRICES ============

def get_cached_market_prices(crop_name: str, state: str = None):
    """Get cached market prices for a crop."""
    params = {"crop_name": crop_name}
    if state:
        params["state"] = state
    return _request("GET", "market_prices", params=params)


def save_market_prices(prices: list):
    """Save market prices to cache."""
    if not prices:
        return
    return _request("POST", "market_prices", data=prices)


# ============ FARMER CONNECT (Social Platform) ============

def get_posts(user_id: str = "", post_type: str = "", limit: int = 50,
              village: str = "", block: str = "", district: str = "",
              state: str = "", search: str = "", sort: str = "latest"):
    """Get posts with filtering by type, location, search, and sort."""
    url = f"{SUPABASE_REST_URL}/posts"
    headers = dict(HEADERS)
    query_parts = []

    if user_id:
        query_parts.append(f"user_id=eq.{user_id}")
    if post_type:
        query_parts.append(f"post_type=eq.{post_type}")
    if village:
        query_parts.append(f"village=eq.{village}")
    if block:
        query_parts.append(f"block=eq.{block}")
    if district:
        query_parts.append(f"district=eq.{district}")
    if state:
        query_parts.append(f"state=eq.{state}")

    # Search in title, content, crop_name, disease_name
    if search:
        query_parts.append(f"or=(title.ilike.%{search}%,content.ilike.%{search}%,crop_name.ilike.%{search}%,disease_name.ilike.%{search}%,location.ilike.%{search}%)")

    if query_parts:
        url += "?" + "&".join(query_parts)

    # Sort - newest, oldest, popular (by likes)
    if sort == "oldest":
        sort_col = "created_at.asc"
    elif sort == "popular":
        sort_col = "likes_count.desc,created_at.desc"
    else:  # latest
        sort_col = "created_at.desc"
    url += ("&" if query_parts else "?") + f"order={sort_col}&limit={limit}"

    try:
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code == 200:
            posts = response.json()
            # Enrich each post with actual like count and comment count
            enriched = []
            for post in posts:
                post_id = str(post.get("id", ""))
                # Count actual likes from post_likes table
                real_likes = _count("post_likes", {"post_id": post_id})
                # Count actual comments from comments table
                real_comments = _count("comments", {"post_id": post_id})
                post["likes_count"] = real_likes
                post["comments_count"] = real_comments
                enriched.append(post)
            return enriched
        print(f"Supabase error {response.status_code}: {response.text}")
        return None
    except requests.RequestException as e:
        print(f"Supabase request failed: {e}")
        return None


def create_post(user_id: str, post_type: str, title: str, content: str,
                crop_name: str = "", disease_name: str = "", symptoms: str = "",
                image_url: str = "", location: str = "",
                village: str = "", block: str = "", district: str = "", state: str = ""):
    """Create a new post."""
    data = {
        "user_id": user_id,
        "post_type": post_type,
        "title": title,
        "content": content,
        "crop_name": crop_name,
        "disease_name": disease_name,
        "symptoms": symptoms,
        "image_url": image_url,
        "location": location,
        "village": village,
        "block": block,
        "district": district,
        "state": state,
        "likes_count": 0,
        "comments_count": 0,
    }
    result = _request("POST", "posts", data=data)
    # If insert returned a list (due to Prefer: return=representation), return first
    if isinstance(result, list):
        return result[0] if result else result
    return result


def update_post(post_id: str, updates: dict):
    """Update a post."""
    return _request("PATCH", "posts", params={"id": post_id}, data=updates)


def delete_post(post_id: str, user_id: str = ""):
    """Delete a post. Optionally verify ownership with user_id."""
    if user_id:
        # Verify the post belongs to this user
        post = _request("GET", "posts", params={"id": post_id})
        if isinstance(post, list) and post:
            if str(post[0].get("user_id", "")) != str(user_id):
                print(f"Permission denied: user {user_id} cannot delete post {post_id}")
                return None
        else:
            print(f"Post {post_id} not found")
            return None
    # Delete associated comments first
    comments = _request("GET", "comments", params={"post_id": post_id})
    if isinstance(comments, list):
        for c in comments:
            _request("DELETE", "comments", params={"id": c.get("id", "")})
    # Delete associated likes
    likes = _request("GET", "post_likes", params={"post_id": post_id})
    if isinstance(likes, list):
        for l in likes:
            _request("DELETE", "post_likes", params={"id": l.get("id", "")})
    return _request("DELETE", "posts", params={"id": post_id})


def get_comments(post_id: str):
    """Get comments for a post with user info."""
    url = f"{SUPABASE_REST_URL}/comments"
    headers = dict(HEADERS)
    url += f"?post_id=eq.{post_id}&order=created_at.asc"
    try:
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code == 200:
            comments = response.json()
            # Enrich comments with user profile info
            enriched = []
            for c in comments:
                uid = str(c.get("user_id", ""))
                profile = get_profile(uid)
                c["user_name"] = profile.get("name", "") if profile else ""
                c["user_village"] = profile.get("village", "") if profile else ""
                enriched.append(c)
            return enriched
        print(f"Supabase error {response.status_code}: {response.text}")
        return None
    except requests.RequestException as e:
        print(f"Supabase request failed: {e}")
        return None


def delete_comment(comment_id: str, user_id: str = ""):
    """Delete a comment. Optionally verify ownership with user_id."""
    if user_id:
        # Verify the comment belongs to this user
        comment = _request("GET", "comments", params={"id": comment_id})
        if isinstance(comment, list) and comment:
            if str(comment[0].get("user_id", "")) != str(user_id):
                print(f"Permission denied: user {user_id} cannot delete comment {comment_id}")
                return None
        else:
            print(f"Comment {comment_id} not found")
            return None
    return _request("DELETE", "comments", params={"id": comment_id})


def create_comment(post_id: str, user_id: str, content: str):
    """Add a comment to a post."""
    data = {
        "post_id": post_id,
        "user_id": user_id,
        "content": content,
    }
    result = _request("POST", "comments", data=data)
    # Update the comments_count field for backward compat, but get_posts always uses _count
    if result:
        try:
            real_count = _count("comments", {"post_id": post_id})
            _request("PATCH", "posts", params={"id": post_id}, data={"comments_count": real_count})
        except Exception as e:
            print(f"Failed to update comments_count: {e}")
    return result


def like_post(post_id: str, user_id: str):
    """Like a post. Uses post_likes table with UNIQUE constraint."""
    # Check if already liked
    existing = _request("GET", "post_likes", params={"post_id": post_id, "user_id": user_id})
    if isinstance(existing, list) and existing:
        # Unlike - delete the like record
        _request("DELETE", "post_likes", params={"post_id": post_id, "user_id": user_id})
        # Update likes_count field for backward compat
        try:
            real_count = _count("post_likes", {"post_id": post_id})
            _request("PATCH", "posts", params={"id": post_id}, data={"likes_count": real_count})
        except Exception as e:
            print(f"Failed to update likes_count: {e}")
        return {"liked": False, "likes_count": _count("post_likes", {"post_id": post_id})}

    # Like - insert into post_likes
    data = {"post_id": post_id, "user_id": user_id}
    result = _request("POST", "post_likes", data=data)
    if result:
        # Update likes_count field for backward compat
        try:
            real_count = _count("post_likes", {"post_id": post_id})
            _request("PATCH", "posts", params={"id": post_id}, data={"likes_count": real_count})
        except Exception as e:
            print(f"Failed to update likes_count: {e}")
        return {"liked": True, "likes_count": _count("post_likes", {"post_id": post_id})}
    return result


# ============ FARM ECONOMY (Profit/Loss) ============

def get_expenses(user_id: str, farm_id: str = None, crop_id: str = None):
    """Get all expenses for a user."""
    params = {"user_id": user_id}
    if farm_id:
        params["farm_id"] = farm_id
    if crop_id:
        params["crop_id"] = crop_id
    return _request("GET", "expenses", params=params)


def create_expense(user_id: str, farm_id: str, crop_id: str, item_name: str,
                   category: str, amount: float, date: str = "", notes: str = ""):
    """Add a new expense."""
    if not date:
        date = datetime.date.today().isoformat()
    data = {
        "user_id": user_id,
        "farm_id": farm_id,
        "crop_id": crop_id,
        "item_name": item_name,
        "category": category,
        "amount": amount,
        "date": date,
        "notes": notes,
    }
    return _request("POST", "expenses", data=data)


def update_expense(expense_id: str, updates: dict):
    """Update an expense."""
    return _request("PATCH", "expenses", params={"id": expense_id}, data=updates)


def delete_expense(expense_id: str):
    """Delete an expense."""
    return _request("DELETE", "expenses", params={"id": expense_id})


def get_revenues(user_id: str, farm_id: str = None, crop_id: str = None):
    """Get all revenues for a user."""
    params = {"user_id": user_id}
    if farm_id:
        params["farm_id"] = farm_id
    if crop_id:
        params["crop_id"] = crop_id
    return _request("GET", "revenues", params=params)


def create_revenue(user_id: str, farm_id: str, crop_id: str, quantity: float,
                   unit: str, price_per_unit: float, date: str = "", notes: str = ""):
    """Add a new revenue entry."""
    if not date:
        date = datetime.date.today().isoformat()
    total_amount = quantity * price_per_unit
    data = {
        "user_id": user_id,
        "farm_id": farm_id,
        "crop_id": crop_id,
        "quantity": quantity,
        "unit": unit,
        "price_per_unit": price_per_unit,
        "total_amount": total_amount,
        "date": date,
        "notes": notes,
    }
    return _request("POST", "revenues", data=data)


def update_revenue(revenue_id: str, updates: dict):
    """Update a revenue entry."""
    if "quantity" in updates or "price_per_unit" in updates:
        # Recalculate total
        revenue = _request("GET", "revenues", params={"id": revenue_id})
        if isinstance(revenue, list) and revenue:
            qty = updates.get("quantity", revenue[0].get("quantity", 0))
            price = updates.get("price_per_unit", revenue[0].get("price_per_unit", 0))
            updates["total_amount"] = qty * price
    return _request("PATCH", "revenues", params={"id": revenue_id}, data=updates)


def delete_revenue(revenue_id: str):
    """Delete a revenue entry."""
    return _request("DELETE", "revenues", params={"id": revenue_id})


def get_farm_summary(user_id: str, farm_id: str = None):
    """Get farm summary with total expenses, revenue, profit/loss, and ROI."""
    expenses = get_expenses(user_id, farm_id) or []
    revenues = get_revenues(user_id, farm_id) or []

    total_expenses = sum(e.get("amount", 0) or 0 for e in expenses)
    total_revenue = sum(r.get("total_amount", 0) or 0 for r in revenues)
    profit_loss = total_revenue - total_expenses
    roi = (profit_loss / total_expenses * 100) if total_expenses > 0 else 0

    # Group expenses by category
    expense_by_category = {}
    for e in expenses:
        cat = e.get("category", "other")
        expense_by_category[cat] = expense_by_category.get(cat, 0) + (e.get("amount", 0) or 0)

    return {
        "user_id": user_id,
        "total_expenses": round(total_expenses, 2),
        "total_revenue": round(total_revenue, 2),
        "profit_loss": round(profit_loss, 2),
        "roi_percent": round(roi, 1),
        "expense_count": len(expenses),
        "revenue_count": len(revenues),
        "expense_by_category": expense_by_category,
        "is_profitable": profit_loss >= 0,
    }


# ============ SMART CROP PROFIT COMPARISON ============

def get_crop_comparison(user_id: str):
    """Compare crop profits to recommend the best crop for the current season."""
    crops = get_crops(user_id) or []
    expenses = get_expenses(user_id) or []
    revenues = get_revenues(user_id) or []

    # Group expenses and revenues by crop
    crop_data = {}
    for crop in crops:
        crop_id = crop.get("id", "")
        crop_name = crop.get("crop_name", "")
        crop_data[crop_id] = {
            "crop_id": crop_id,
            "crop_name": crop_name,
            "planted_date": crop.get("planted_date", ""),
            "expected_harvest_date": crop.get("expected_harvest_date", ""),
            "crop_stage": crop.get("crop_stage", ""),
            "total_expenses": 0,
            "total_revenue": 0,
            "profit": 0,
            "roi": 0,
        }

    for e in expenses:
        crop_id = e.get("crop_id", "")
        if crop_id in crop_data:
            crop_data[crop_id]["total_expenses"] += e.get("amount", 0) or 0

    for r in revenues:
        crop_id = r.get("crop_id", "")
        if crop_id in crop_data:
            crop_data[crop_id]["total_revenue"] += r.get("total_amount", 0) or 0

    # Calculate profit and ROI
    for crop_id, data in crop_data.items():
        data["profit"] = data["total_revenue"] - data["total_expenses"]
        data["roi"] = (data["profit"] / data["total_expenses"] * 100) if data["total_expenses"] > 0 else 0

    # Sort by profit descending
    crop_list = sorted(crop_data.values(), key=lambda x: x["profit"], reverse=True)

    # Determine best crop
    best_crop = crop_list[0] if crop_list else None

    # Generate recommendation message
    recommendation = ""
    if best_crop and len(crop_list) > 1:
        second = crop_list[1]
        recommendation = (
            f"{best_crop['crop_name']} earned ₹{best_crop['profit']:,.0f} "
            f"with a {best_crop['crop_stage']} stage, while "
            f"{second['crop_name']} earned ₹{second['profit']:,.0f}. "
            f"Based on your farm history, {best_crop['crop_name']} performed better."
        )
    elif best_crop:
        recommendation = f"{best_crop['crop_name']} is your most profitable crop with ₹{best_crop['profit']:,.0f} profit."

    return {
        "user_id": user_id,
        "crops": crop_list,
        "best_crop": best_crop,
        "recommendation": recommendation,
        "total_crops_compared": len(crop_list),
    }