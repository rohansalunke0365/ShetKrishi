# 🌾 FarmSathi — Smart Agriculture Assistant

An AI-powered smart farming platform for Indian farmers with village-level weather, multilingual AI assistance, crop recommendations, disease detection, market prices, and a community farming network.

---

## ✨ Features

### Core Smart-Farming Modules
- **Village-Level Weather** — Real-time weather + rain probability for the user's exact village (Open-Meteo + OpenStreetMap Nominatim geocoding, no static data)
- **Crop Recommendation** — Suggests crops based on season, soil, water availability, and last-2-years market price trends
- **Disease Detection** — Real-time AI image analysis (NVIDIA vision model with PIL-based image feature analysis fallback — never static). Shows which model analyzed the image
- **Fertilizer Guidance** — Simple, stage-based advice (no NPK jargon needed)
- **Irrigation Advice** — Weather-aware irrigation scheduling in the user's preferred language
- **Market Prices** — Real-time mandi prices from data.gov.in, filtered to *nearby* markets only
- **AI Assistant** — Multilingual chat (English, हिंदी, मराठी) that answers using the farmer's own context (crop, location, land, water)

### 🌐 Farmer Connect — Social Farming Platform
- Share crop growth updates and field photos
- Post disease images with crop name + symptoms
- Community discussions, comments, likes
- Disease awareness alerts to relevant farmers
- Knowledge sharing of tips and successful practices

### 💰 Farm Economy — Profit/Loss Management
- Add expenses (seeds, fertilizer, pesticides, labour, irrigation) with categories
- Add revenue (crop quantity × selling price)
- Automatic total investment, revenue, profit/loss, and ROI calculation
- Farm summary dashboard

### 🧠 Smart Crop Profit Comparison
- Compares crops from the same/similar season with similar cultivation duration
- Uses the farmer's own historical records
- Recommends the better-performing crop with a smart notification explaining why

---

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js (optional, for serving frontend)

### 1. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Secrets

Copy `.env.example` to `.env` and fill in your API keys:

```bash
SUPABASE_URL=your-supabase-url
SUPABASE_KEY=your-supabase-service-key
DATA_GOV_API_KEY=your-datagov-in-key
NVIDIA_API_KEYS=key1,key2   # comma-separated, rotates automatically
```

> ⚠️ **Never commit `.env` to git.** All secrets are read from environment variables at runtime.

### 3. Create Database Tables

Run `supabase_migration.sql` in the Supabase SQL Editor to create the new feature tables:
- `posts`, `comments`, `post_likes` (Farmer Connect)
- `expenses`, `revenues` (Farm Economy)
- `farm_records` (Profit comparison + crop history)

### 4. Start the Backend

```bash
cd backend
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

### 5. Open the Frontend

Open `frontend/index.html` in your browser, or serve it:

```bash
cd frontend
python -m http.server 3000
```

Then visit `http://localhost:3000`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/crop-recommendation` | Crop recommendations (season/soil/water + market trends) |
| GET | `/api/weather` | Village-level weather forecast + rain probability |
| GET | `/api/irrigation` | Weather-aware irrigation advice |
| GET | `/api/fertilizer` | Stage-based fertilizer guidance |
| POST | `/api/disease-detection` | Disease detection (image upload, real-time) |
| GET | `/api/market-prices` | Nearby market prices (real-time data.gov.in) |
| POST | `/api/chat` | Multilingual AI assistant |
| — *Farmer Connect* — | | |
| GET/POST | `/api/posts` | List / create community posts |
| GET/POST | `/api/posts/{id}/comments` | List / add comments |
| POST | `/api/posts/{id}/like` | Like a post |
| DELETE | `/api/posts/{id}` | Delete own post |
| DELETE | `/api/comments/{id}` | Delete own comment |
| — *Farm Economy* — | | |
| GET/POST | `/api/expenses/{user_id}` | List / add expenses |
| DELETE | `/api/expenses/{id}` | Delete expense |
| GET/POST | `/api/revenues/{user_id}` | List / add revenue |
| DELETE | `/api/revenues/{id}` | Delete revenue |
| GET | `/api/farm-summary/{user_id}` | Total investment, revenue, profit/loss, ROI |
| — *Crop Comparison* — | | |
| GET | `/api/crop-comparison/{user_id}` | Compare past crops (same season + duration) |
| POST | `/api/farm-records/{user_id}` | Save a farm record for comparison |

---

## 🧠 AI & Data Sources

| Component | Source | Notes |
|-----------|--------|-------|
| Weather | Open-Meteo (free, no key) | Real-time, village coordinates via Nominatim |
| Village geocoding | OpenStreetMap Nominatim (free) | Village name → lat/lon on demand |
| Disease detection | NVIDIA vision model + PIL feature analysis | Real-time, never static; model name shown on UI |
| AI assistant | NVIDIA NIM (llama-3.1-70b) | Multilingual, context-aware |
| Market prices | data.gov.in Mandi API | Real-time, nearby-market filtered |
| Crop data | `backend/data/crops.py` | Crop seasons, soil needs, market trends |

### Languages
- English (en), हिंदी (hi), मराठी (mr)
- AI responses, UI, disease explanations, irrigation and fertilizer advice all follow the user's selected language

---

## 🗂️ Project Structure

```
FarmSathi/
├── backend/
│   ├── main.py                    # FastAPI app — all 43+ API routes
│   ├── supabase_client.py         # Supabase connection (env-based)
│   ├── data/
│   │   ├── crops.py               # Crop knowledge base
│   │   └── market_prices.py       # Market price fallback data
│   └── services/
│       ├── weather.py             # Open-Meteo + Nominatim village geocoding
│       ├── disease_detection.py   # Real-time AI disease analysis
│       ├── nvidia_ai.py           # NVIDIA NIM clients (key rotation)
│       ├── market_api.py          # data.gov.in mandi prices
│       ├── crop_recommendation.py # Crop suggestions + market trends
│       ├── fertilizer.py          # Stage-based guidance
│       └── ...
├── frontend/
│   ├── index.html                 # Main app (Spa layout, sidebar)
│   ├── app.js                     # Frontend logic
│   ├── styles.css                 # Theming + sidebar backgrounds
│   ├── locations.js               # State → district → taluka villages
│   ├── translations.js            # en / hi / mr translations
│   └── ...
├── supabase_migration.sql         # New feature tables (run in Supabase)
└── docs/
    └── MODEL_EXPLAINER.md         # Plain-language model explanation
```

---

## 🆓 Free Stack

| Component | Technology | Cost |
|-----------|-----------|------|
| Backend | FastAPI (Python) | Free |
| Frontend | HTML/CSS/JS | Free |
| Weather | Open-Meteo API | Free (no key) |
| Geocoding | OpenStreetMap Nominatim | Free (no key) |
| AI | NVIDIA NIM free tier | Free |
| Market data | data.gov.in | Free |
| Database | Supabase | Free tier |

---

## 📅 Hackathon Timeline

| Date | Milestone |
|------|-----------|
| Aug 10–12 | Round 1: Ideathon (PPT submission) |
| Aug 13 | Top 20 teams announced |
| Aug 14–15 | Round 2: Prototype development |
| Aug 16 | Grand Finale: Live presentation |

---

## 👥 Team

**Team Name:** [Your Team Name]
**Members:** [Member 1], [Member 2], [Member 3], [Member 4]
**College:** [Your College]

---

## 📞 Contact

- **Hackathon:** NexBuildOn Hack 2026
- **Problem Statement:** 7 — Smart Agriculture
- **Website:** www.nexbuildoncommunity.in
- **Email:** support@nexbuildoncommunity.in

---

*Built for NexBuildOn Hack 2026 — Innovating for Real-World Impact* 🌾