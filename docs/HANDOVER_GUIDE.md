# FarmSathi — Complete Project Handover Guide

> **From Seed to Sale — Smarter Decisions for Every Farmer**  
> NexBuildOn Hack 2026 | Problem Statement 7: Smart Agriculture

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Complete Tech Stack](#complete-tech-stack)
3. [Architecture & Data Flow](#architecture--data-flow)
4. [Database Schema (Supabase)](#database-schema-supabase)
5. [Backend Setup & Configuration](#backend-setup--configuration)
6. [Frontend Setup & Architecture](#frontend-setup--architecture)
7. [AI/ML Models](#aiml-models)
8. [API Endpoints Reference](#api-endpoints-reference)
9. [Running the Project](#running-the-project)
10. [Deployment Guide](#deployment-guide)
11. [Known Issues & Limitations](#known-issues--limitations)
12. [Future Enhancements](#future-enhancements)
13. [Contact & Support](#contact--support)

---

## 🎯 Project Overview

FarmSathi is an AI-powered farming assistant designed for Indian farmers. It provides:
- **Crop Recommendations** based on location, season, soil type, and water availability
- **Weather Forecasts** (5-day) with irrigation advice
- **Disease Detection** from leaf photos using deep learning
- **Fertilizer Guidance** with optional soil report analysis
- **Market Intelligence** comparing nearby mandi prices with transport costs

### Target Users
- Small and marginal farmers in India
- Agricultural extension workers
- Farmer producer organizations (FPOs)

### Key Differentiators
- 100% free and open-source stack
- Works offline for core features (except weather/market)
- Multilingual support (English, Hindi, Marathi)
- No API keys required for core functionality
- Designed for low-bandwidth environments

---

## 🛠️ Complete Tech Stack

### Backend
| Component | Technology | Version | Purpose |
|-----------|-----------|---------|---------|
| Framework | FastAPI | 0.115.6 | REST API server |
| ASGI Server | Uvicorn | 0.34.0 | Production server |
| Validation | Pydantic | 2.10.4 | Data validation |
| ML - General | Scikit-learn | 1.6.0 | Crop recommendation model |
| ML - Images | TensorFlow | 2.16.1 | Disease detection CNN |
| Image Processing | Pillow | 11.0.0 | Image preprocessing |
| Data Processing | Pandas | 2.2.3 | Data manipulation |
| Numeric | NumPy | 1.26.4 | Array operations |
| HTTP Client | Requests | 2.32.3 | External API calls |
| File Uploads | python-multipart | 0.0.20 | Form data handling |
| Model Serialization | Joblib | 1.4.2 | Model persistence |

### Frontend
| Component | Technology | Purpose |
|-----------|-----------|---------|
| Structure | HTML5 | Page markup |
| Styling | CSS3 | Responsive design |
| Logic | Vanilla JavaScript | SPA routing, API calls |
| Fonts | Plus Jakarta Sans, Inter | Typography |
| Icons | Custom SVG | Visual elements |
| Client SDK | Supabase JS | Database operations |

### Database & Storage
| Component | Technology | Purpose |
|-----------|-----------|---------|
| Primary DB | Supabase (PostgreSQL) | User profiles, farms, crops |
| Model Storage | Local filesystem | Trained ML models (disease_model.h5) |
| Crop Knowledge | Python modules | Static data (crops.py, market_prices.py) |

### External APIs
| Service | Purpose | Cost |
|---------|---------|------|
| Open-Meteo | Weather forecasts | Free (no key) |
| AGMARKNET | Market prices | Free (web scraping) |
| Supabase | Backend-as-a-Service | Free tier |

### DevOps & Tools
| Tool | Purpose |
|------|---------|
| Git | Version control |
| Google Colab | Model training (T4 GPU) |
| Render/Railway | Deployment (optional) |

---

## 🏗️ Architecture & Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  index.html (SPA Shell)                              │  │
│  │  ├── Hash Router (#/dashboard, #/weather, etc.)      │  │
│  │  ├── Page Renderers (app.js)                         │  │
│  │  ├── Translations (translations.js - 3 languages)     │  │
│  │  ├── Icon System (icons.js - SVG sprites)            │  │
│  │  ├── Location Data (locations.js - India states)     │  │
│  │  └── Supabase Client (direct DB access)              │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────┬─────────────────────────────────────┘
                        │ HTTP/HTTPS
                        │
┌───────────────────────▼─────────────────────────────────────┐
│                        BACKEND                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  FastAPI Application (main.py)                       │  │
│  │  ┌────────────────────────────────────────────────┐  │  │
│  │  │  ROUTERS (Endpoints)                           │  │  │
│  │  │  ├── /api/profile (CRUD)                       │  │  │
│  │  │  ├── /api/farms (CRUD)                         │  │  │
│  │  │  ├── /api/crops (CRUD)                         │  │  │
│  │  │  ├── /api/crop-recommendation (GET)            │  │  │
│  │  │  ├── /api/weather (GET)                        │  │  │
│  │  │  ├── /api/irrigation (GET)                     │  │  │
│  │  │  ├── /api/fertilizer (GET)                     │  │  │
│  │  │  ├── /api/disease-detection (POST - image)     │  │  │
│  │  │  └── /api/market-prices (GET)                  │  │  │
│  │  └────────────────────────────────────────────────┘  │  │
│  │  ┌────────────────────────────────────────────────┐  │  │
│  │  │  SERVICES (Business Logic)                     │  │  │
│  │  │  ├── crop_recommendation.py (scikit-learn)     │  │  │
│  │  │  ├── weather.py (Open-Meteo integration)       │  │  │
│  │  │  ├── fertilizer.py (Rule-based system)         │  │  │
│  │  │  ├── disease_detection.py (TensorFlow CNN)     │  │  │
│  │  │  └── market_api.py (AGMARKNET scraper)         │  │  │
│  │  └────────────────────────────────────────────────┘  │  │
│  │  ┌────────────────────────────────────────────────┐  │  │
│  │  │  DATA LAYER                                    │  │  │
│  │  │  ├── supabase_client.py (REST API wrapper)     │  │  │
│  │  │  ├── crops.py (Crop knowledge base)            │  │  │
│  │  │  └── market_prices.py (Static price data)      │  │  │
│  │  └────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────┬─────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
┌───────▼──────┐  ┌──────▼─────┐  ┌──────▼──────────┐
│  Supabase    │  │  Open-Meteo│  │  AGMARKNET      │
│  (PostgreSQL)│  │  API       │  │  (Web Scraping) │
│              │  │            │  │                  │
│  Tables:     │  │  Weather   │  │  Market Prices   │
│  - profiles  │  │  Data      │  │  by District     │
│  - farms     │  │            │  │                  │
│  - crops     │  │            │  │                  │
│  - market_   │  │            │  │                  │
│    prices    │  │            │  │                  │
└──────────────┘  └────────────┘  └──────────────────┘
```

### Request Flow Example
```
User selects crop → Frontend calls POST /api/crops
                    ↓
              FastAPI receives Form data
                    ↓
           supabase_client.py inserts row
                    ↓
           Supabase REST API (PostgreSQL)
                    ↓
           Returns created crop object
                    ↓
              Frontend updates UI
```

---

## 🗄️ Database Schema (Supabase)

### Tables

#### 1. profiles
User profile information (extends Supabase Auth users).

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key, references auth.users |
| name | TEXT | Farmer's name |
| email | TEXT | Email address |
| language | TEXT | Preferred language (en/hi/mr) |
| state | TEXT | Indian state |
| district | TEXT | District name |
| block | TEXT | Block/Taluka |
| village | TEXT | Village name |
| created_at | TIMESTAMP | Auto-generated |
| updated_at | TIMESTAMP | Auto-updated |

**Indexes:** `id` (PK)

#### 2. farms
Farm details for each user.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to profiles |
| farm_name | TEXT | Farm name |
| state | TEXT | State |
| district | TEXT | District |
| block | TEXT | Block |
| village | TEXT | Village |
| soil_type | TEXT | loamy/black/alluvial/clay/sandy/red |
| water_availability | TEXT | low/medium/high |
| area_acres | FLOAT | Farm size |
| created_at | TIMESTAMP | Auto-generated |
| updated_at | TIMESTAMP | Auto-updated |

**Indexes:** `user_id`, `id` (PK)

#### 3. crops
Crop records linked to farms.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Owner |
| farm_id | UUID | Farm reference |
| crop_name | TEXT | Crop name |
| variety | TEXT | Variety (optional) |
| planted_date | DATE | Planting date |
| expected_harvest_date | DATE | Expected harvest |
| crop_stage | TEXT | germination/vegetative/flowering/maturity/harvest |
| status | TEXT | active/completed/archived |
| notes | TEXT | Farmer notes |
| created_at | TIMESTAMP | Auto-generated |
| updated_at | TIMESTAMP | Auto-updated |

**Indexes:** `user_id`, `farm_id`, `id` (PK)

#### 4. market_prices (Optional cache)
Cached market prices for offline use.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| crop_name | TEXT | Crop name |
| state | TEXT | State |
| district | TEXT | District |
| market_name | TEXT | Mandi name |
| price_per_quintal | FLOAT | Price in ₹ |
| date | DATE | Price date |
| created_at | TIMESTAMP | Auto-generated |

### Supabase Setup Instructions

1. **Create Project:** Go to [supabase.com](https://supabase.com) → New Project
2. **Get Credentials:** Settings → API → Copy URL and anon/public key
3. **Update Code:**
   ```python
   # backend/supabase_client.py
   SUPABASE_URL = "YOUR_PROJECT_URL"
   SUPABASE_KEY = "YOUR_ANON_KEY"
   ```
   ```javascript
   // frontend/app.js
   const SUPABASE_URL = "YOUR_PROJECT_URL";
   const SUPABASE_KEY = "YOUR_PUBLISHABLE_KEY";
   ```
4. **Run SQL:** Execute schema from `docs/supabase_schema.sql` (if exists)
5. **Enable RLS:** (Optional) Enable Row Level Security for production

---

## ⚙️ Backend Setup & Configuration

### Directory Structure
```
backend/
├── main.py                    # FastAPI app entry point
├── requirements.txt           # Python dependencies
├── supabase_client.py         # Database wrapper
├── data/
│   ├── crops.py              # Crop knowledge base
│   └── market_prices.py      # Market price data
├── services/
│   ├── crop_recommendation.py # ML-based recommendations
│   ├── weather.py             # Weather + irrigation
│   ├── fertilizer.py          # Fertilizer advice
│   ├── disease_detection.py   # CNN disease detection
│   └── market_api.py          # AGMARKNET integration
├── models/
│   └── disease_model.h5       # Trained model (not in repo)
└── test_app.py                # Basic tests
```

### Environment Variables
Currently hardcoded. For production, use `.env`:
```python
# .env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_key
OPENMETEO_URL=https://api.open-meteo.com/api/v1
```

### Key Services Explained

#### 1. Crop Recommendation (`crop_recommendation.py`)
- Uses **RandomForest** classifier (scikit-learn)
- Features: district, season, soil_type, water_availability, temperature
- Output: Top 3 crop recommendations with scores and reasons
- Knowledge base: `data/crops.py` contains crop requirements

#### 2. Weather Service (`weather.py`)
- Integrates **Open-Meteo API** (free, no key)
- Endpoint: `https://api.open-meteo.com/api/v1/forecast`
- Returns: Current weather + 5-day forecast
- Calculates: Rain probability, irrigation timing

#### 3. Irrigation Advisor (`weather.py`)
- Rule-based system
- Inputs: Crop type, stage, days since irrigation, soil moisture
- Output: Action (IRRIGATE/DELAY/SKIP) + confidence + water needs
- Considers: Weather forecast, crop water requirements

#### 4. Fertilizer Service (`fertilizer.py`)
- Rule-based NPK recommendations
- Crop-specific fertilizer schedules by growth stage
- Optional soil report analysis (N, P, K, pH values)

#### 5. Disease Detection (`disease_detection.py`)
- **MobileNetV2** with custom classification head
- Input: Leaf image (any size, auto-resized to 224x224)
- Output: Disease name, confidence, symptoms, treatment, prevention
- Model: Trained on PlantVillage dataset (38 classes)

#### 6. Market API (`market_api.py`)
- Web scraping of AGMARKNET data
- Calculates: Distance, hamali charges, transport cost
- Output: Net value per quintal (price - all costs)
- Ranks markets by profitability

---

## 🎨 Frontend Setup & Architecture

### Directory Structure
```
frontend/
├── index.html           # Main SPA shell
├── login.html           # Login page (optional)
├── onboarding.html      # Onboarding flow
├── app.js               # Main application logic
├── styles.css           # Complete styling
├── icons.js             # SVG icon definitions
├── translations.js      # i18n strings (EN/HI/MR)
└── locations.js         # India location hierarchy
```

### SPA Routing (Hash-based)

The app uses **hash-based routing** (`#/page`). No server configuration needed.

```javascript
// app.js - Router
function router() {
    const hash = location.hash.slice(1) || "/dashboard";
    const routes = {
        "/dashboard": renderDashboard,
        "/myfarm": renderMyFarm,
        "/weather": renderWeather,
        "/irrigation": renderIrrigation,
        "/fertilizer": renderFertilizer,
        "/disease": renderDisease,
        "/market": renderMarket,
        "/croprec": renderCropRec,
        "/history": renderHistory,
        "/settings": renderSettings,
    };
    const renderer = routes[hash] || renderDashboard;
    renderer();
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", () => {
    initAuth(); // Load user data
    router();   // Render initial page
});
```

### State Management

```javascript
// Global state (app.js)
let currentLang = localStorage.getItem("farmSathiLang") || "en";
let currentPage = "dashboard";
let currentUser = null;      // Supabase auth user
let userProfile = null;      // Profile row
let userFarms = [];          // User's farms
let userCrops = [];          // User's crops
```

### Authentication Flow

1. **Login** (`login.html`):
   - Simple email/password form
   - Calls `supabase.auth.signInWithPassword()`
   - On success: redirects to `index.html#/dashboard`

2. **Session Persistence**:
   - Supabase auto-refreshes tokens
   - `currentUser` stored in memory
   - Profile loaded from Supabase on app start

3. **Onboarding** (`onboarding.html`):
   - Collects: Name, location (state/district/block/village)
   - Creates profile in Supabase
   - Creates default farm
   - Redirects to dashboard

### Page Renderers

Each page has a `render*()` function that:
1. Clears `#pageContent`
2. Injects HTML template with translated strings
3. Attaches event listeners
4. Loads data via API

**Example:**
```javascript
async function renderWeather() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `<div class="page">...</div>`; // Template
    loadWeather(); // Fetch data
}
```

### Internationalization (i18n)

**Structure:**
```javascript
// translations.js
const TRANSLATIONS = {
    en: {
        appName: "FarmSathi",
        nav: { dashboard: "Dashboard", ... },
        dashboard: { morning: "Good Morning", ... }
    },
    hi: { /* Hindi translations */ },
    mr: { /* Marathi translations */ }
};
```

**Usage:**
```javascript
function t(key) {
    // Supports dot notation: "nav.dashboard"
    const keys = key.split(".");
    let val = TRANSLATIONS[currentLang];
    for (const k of keys) val = val?.[k];
    return val || key;
}
```

### CSS Architecture

- **CSS Variables** for theming (colors, fonts, spacing)
- **BEM-like naming** for components
- **Mobile-first** responsive design
- **Dark mode ready** (variables defined)

```css
:root {
    --primary: #16a34a;       /* Green-600 */
    --primary-dark: #15803d;  /* Green-700 */
    --font-display: 'Plus Jakarta Sans', sans-serif;
    --font-body: 'Inter', sans-serif;
    --text-primary: #1f2937;
    --text-secondary: #6b7280;
}
```

---

## 🧠 AI/ML Models

### Disease Detection Model

**Architecture:** MobileNetV2 + Custom Head

```
Input (224x224x3)
    ↓
MobileNetV2 (pre-trained on ImageNet)
    ↓
GlobalAveragePooling2D
    ↓
Dense (256, ReLU)
    ↓
Dropout (0.3)
    ↓
Dense (38, Softmax)
    ↓
Output: [disease_1, disease_2, ...] (38 classes)
```

**Training Details:**
- **Dataset:** PlantVillage (Kaggle)
- **Images:** 54,000+ leaf photos
- **Classes:** 38 diseases across 14 crops
- **Augmentation:** Random rotation, flip, zoom, shift
- **Optimizer:** Adam (lr=0.0001)
- **Loss:** Categorical Crossentropy
- **Epochs:** 20-30 (early stopping)
- **Hardware:** Google Colab T4 GPU (free)

**Training Notebook:** `notebooks/disease_model_training.ipynb`

**To Retrain:**
1. Open notebook in Colab
2. Upload PlantVillage dataset to Google Drive
3. Click "Runtime → Run all"
4. Wait 20-30 minutes
5. Download `disease_model.h5`
6. Place in `backend/models/`

### Crop Recommendation Model

**Algorithm:** RandomForest Classifier

**Features:**
- District (encoded)
- Season (Rabi/Kharif/Zaid)
- Soil type (loamy/black/alluvial/clay/sandy/red)
- Water availability (low/medium/high)
- Temperature (°C)

**Target:** Best crop to grow (top 3 recommendations)

**Training Data:** `data/crops.py` (rule-based + historical data)

**Note:** Currently uses a simple knowledge base. For better accuracy, replace with:
```python
from sklearn.ensemble import RandomForestClassifier
# Train on historical yield data
```

---

## 🔌 API Endpoints Reference

### Base URL
```
http://localhost:8000
```

### Endpoints

#### Health Check
```http
GET /api/health
Response: {"status": "ok", "message": "FarmSathi API is running"}
```

#### Profile CRUD
```http
GET /api/profile/{user_id}
POST /api/profile
PUT /api/profile/{user_id}
Body (Form): user_id, name, email, language, state, district, block, village
```

#### Farm CRUD
```http
GET /api/farms/{user_id}
POST /api/farms
Body: user_id, farm_name, state, district, block, village, soil_type, water_availability, area_acres
PUT /api/farms/{farm_id}
DELETE /api/farms/{farm_id}
```

#### Crop CRUD
```http
GET /api/crops/{user_id}?farm_id={farm_id}
POST /api/crops
Body: user_id, farm_id, crop_name, variety, planted_date, expected_harvest_date, crop_stage, status, notes
PUT /api/crops/{crop_id}
DELETE /api/crops/{crop_id}
```

#### Crop Recommendation
```http
GET /api/crop-recommendation?district=Nashik&season=rabi&soil=loamy&water=medium&temperature=25
Response:
{
  "recommendations": [
    {
      "rank": 1,
      "crop": "Onion",
      "score": 95,
      "reasons": ["Suitable for loamy soil", "Matches rabi season"],
      "duration_days": 120,
      "water_need": "medium"
    }
  ]
}
```

#### Weather Forecast
```http
GET /api/weather?district=Nashik&days=5
Response:
{
  "current": {"temperature": 28, "humidity": 65, "wind_speed": 12, "weather": "Clear"},
  "daily": [
    {"date": "2026-08-11", "temp_max": 32, "temp_min": 22, "weather": "Sunny", "precip_probability": 10}
  ],
  "rain_expected_next_2_days": false,
  "rain_dates": []
}
```

#### Irrigation Advice
```http
GET /api/irrigation?district=Nashik&crop=Onion&crop_stage=vegetative&days_since_irrigation=3&soil_moisture=normal
Response:
{
  "action": "IRRIGATE",
  "advice": "Irrigate today. No rain expected in next 2 days.",
  "confidence": "High",
  "crop_stage": "vegetative",
  "daily_water_need_mm": 8.5,
  "rain_expected_next_2_days": false
}
```

#### Fertilizer Advice
```http
GET /api/fertilizer?crop=Tomato&stage=vegetative&nitrogen=300&phosphorus=20&potassium=200&ph=6.5
Response:
{
  "recommended_fertilizer": "Urea + DAP + MOP",
  "npk_ratio": "120:60:60 kg/ha",
  "general_advice": "Apply nitrogen in split doses...",
  "has_soil_report": true,
  "soil_analysis": ["Nitrogen is optimal", "Phosphorus is low..."]
}
```

#### Disease Detection
```http
POST /api/disease-detection
Body (Form): file=@leaf.jpg, crop=Tomato
Response:
{
  "crop": "tomato",
  "disease": "Early Blight",
  "confidence": 92.5,
  "symptoms": "Brown spots with concentric rings...",
  "treatment": ["Apply fungicide", "Remove infected leaves"],
  "prevention": "Avoid overhead watering, ensure good air circulation"
}
```

#### Market Prices
```http
GET /api/market-prices?crop=onion&district=Nashik&state=Maharashtra&village=xyz
Response:
{
  "source": "AGMARKNET (live)",
  "crop": "onion",
  "best_market": {
    "name": "Nashik APMC",
    "price_per_quintal": 2500,
    "distance_km": 5
  },
  "markets": [
    {
      "name": "Nashik APMC",
      "district": "Nashik",
      "price_per_quintal": 2500,
      "hamali_charges": 50,
      "transport_cost": 100,
      "net_value_per_quintal": 2350
    }
  ]
}
```

---

## 🚀 Running the Project

### Prerequisites
- Python 3.9+
- pip
- (Optional) Node.js for frontend serving

### Step 1: Clone Repository
```bash
git clone <repo-url>
cd FarmSathi
```

### Step 2: Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### Step 3: Configure Supabase
1. Create Supabase project at [supabase.com](https://supabase.com)
2. Run `docs/supabase_schema.sql` in Supabase SQL Editor
3. Update credentials in `backend/supabase_client.py`

### Step 4: Train Disease Model (Optional)
```bash
# Open Google Colab
# Upload: notebooks/disease_model_training.ipynb
# Run all cells
# Download disease_model.h5
# Place in: backend/models/disease_model.h5
```

### Step 5: Start Backend
```bash
cd backend
uvicorn main:app --reload
```

**API available at:** `http://localhost:8000`  
**Docs:** `http://localhost:8000/docs` (Swagger UI)

### Step 6: Start Frontend
```bash
# Option 1: Direct open
cd frontend
open index.html  # Mac
start index.html # Windows

# Option 2: Serve via HTTP server
cd frontend
python -m http.server 3000
# Visit: http://localhost:3000
```

### Verify Setup
```bash
# Test backend
curl http://localhost:8000/api/health

# Expected: {"status":"ok","message":"FarmSathi API is running"}
```

---

## 🚢 Deployment Guide

### Backend Deployment

#### Option 1: Render (Free Tier)
1. Push code to GitHub
2. Connect repo to Render
3. Build command: `pip install -r backend/requirements.txt`
4. Start command: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add environment variable: `SUPABASE_URL`, `SUPABASE_KEY`

#### Option 2: Railway (Free Tier)
1. Connect GitHub repo
2. Railway auto-detects Python
3. Set root directory to `backend`
4. Add env vars

#### Option 3: VPS (DigitalOcean, AWS EC2)
```bash
# SSH into server
sudo apt update
sudo apt install python3-pip python3-venv

# Clone repo
git clone <repo-url>
cd FarmSathi/backend

# Setup venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Run with systemd
sudo nano /etc/systemd/system/farmsathi.service
```
```ini
[Unit]
Description=FarmSathi Backend
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/FarmSathi/backend
ExecStart=/home/ubuntu/FarmSathi/backend/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always

[Install]
WantedBy=multi-user.target
```
```bash
sudo systemctl enable farmsathi
sudo systemctl start farmsathi
```

### Frontend Deployment

#### Option 1: Netlify (Free)
1. Drag `frontend/` folder to Netlify
2. Publish directory: `frontend/`
3. Update `API_BASE` in `app.js` to production URL

#### Option 2: Vercel
```bash
cd frontend
npx vercel
```

#### Option 3: Same Server (Nginx)
```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/farmsathi
```
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /home/ubuntu/FarmSathi/frontend;
        index index.html;
    }

    location /api {
        proxy_pass http://localhost:8000;
    }
}
```

### Important: Update CORS
```python
# backend/main.py
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com", "http://localhost:3000"],  # Add production domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## ⚠️ Known Issues & Limitations

1. **Disease Model Not Included**
   - `disease_model.h5` not in repo (too large)
   - Must train separately using Colab notebook

2. **Supabase Credentials Hardcoded**
   - Use environment variables in production
   - Rotate keys if exposed

3. **AGMARKNET Scraping**
   - No official API; scraping may break if site changes
   - Consider caching results in Supabase

4. **No Email Verification**
   - Users can sign up with any email
   - Add Supabase Auth email verification for production

5. **Limited Error Handling**
   - Basic try/catch blocks
   - No structured logging
   - No retry logic for failed API calls

6. **No Rate Limiting**
   - Add to prevent abuse in production

7. **Market Prices Not Real-Time**
   - AGMARKNET updates are periodic, not live

8. **No Input Validation**
   - Backend trusts form inputs
   - Add Pydantic models for validation

---

## 🔮 Future Enhancements

### High Priority
1. **WhatsApp/SMS Integration**
   - Send daily weather/irrigation alerts via Twilio
   - Reduces app dependency

2. **Offline Mode**
   - Service worker for PWA
   - Cache API responses in IndexedDB

3. **Multilingual Voice**
   - Text-to-speech for low-literacy users
   - Speech-to-text for input

4. **Crop Calendar**
   - Visual timeline for planting/harvesting
   - Reminders for farm activities

### Medium Priority
5. **Satellite Imagery**
   - NDVI from Sentinel-2 (free)
   - Detect crop stress early

6. **Community Features**
   - Farmer forums
   - Expert Q&A
   - Knowledge sharing

7. **Finance Integration**
   - Crop insurance suggestions
   - Government scheme recommendations

8. **Supply Chain**
   - Direct buyer connections
   - Logistics coordination

### Low Priority
9. **Mobile Apps**
   - React Native / Flutter wrappers
   - Push notifications

10. **AI Chatbot**
    - Dialogflow / Rasa integration
    - 24/7 farming assistant

11. **Analytics Dashboard**
    - Admin panel for FPOs
    - Yield predictions

---

## 📞 Contact & Support

### Project Maintainers
- **Team Name:** [Your Team Name]
- **Members:** [Member 1], [Member 2], [Member 3], [Member 4]
- **College:** [Your College]

### Hackathon Info
- **Event:** NexBuildOn Hack 2026
- **Problem:** Smart Agriculture (PS7)
- **Website:** www.nexbuildoncommunity.in
- **Email:** support@nexbuildoncommunity.in

### Getting Help
1. Check `docs/MODEL_EXPLAINER.md` for ML model details
2. Review `PPT_CONTENT.md` for presentation content
3. Run tests: `pytest backend/test_app.py`
4. Check Swagger docs: `http://localhost:8000/docs`

---

## 📚 Additional Resources

- **FastAPI Docs:** https://fastapi.tiangolo.com
- **Supabase Docs:** https://supabase.com/docs
- **TensorFlow Tutorials:** https://www.tensorflow.org/tutorials
- **Open-Meteo API:** https://open-meteo.com/en/docs
- **PlantVillage Dataset:** https://data.mendeley.com/datasets/tywbtsjrjv/1

---


