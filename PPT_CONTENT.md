# 🌾 FarmSathi — Round 1 PPT Content (Copy-Paste Ready)

> **Hackathon:** NexBuildOn Hack 2026 — Round 1 (Ideathon)
> **Problem Statement:** 7 — Smart Agriculture
> **Tagline:** *"From Seed to Sale — Smarter Decisions for Every Farmer"*

---

## ✅ How to Use This Document

1. Open your official Canva template.
2. For each slide, copy the text under the matching slide number.
3. Replace the text boxes in Canva with this content.
4. For **diagram slides (6 & 8)**, use the flow description to draw boxes/arrows in Canva.
5. **Only 4 fields need your input:** Team Name, Team Leader, Team Members, College.

---

## 📄 SLIDE 1 — TITLE SLIDE

**Main Title:**
```
FarmSathi
```

**Subtitle:**
```
From Seed to Sale — Smarter Decisions for Every Farmer
```

**Tagline / One-liner:**
```
An AI-powered farming assistant that converts agricultural and market data into simple, personalized actions for Indian farmers.
```

**Fields to fill:**
```
Team Name: [YOUR TEAM NAME]
Team Members: [MEMBER 1], [MEMBER 2], [MEMBER 3], [MEMBER 4]
College: [YOUR COLLEGE NAME]
Problem Statement: 7 — Smart Agriculture
```

**Visual suggestion:** Farmer + crops + smartphone showing weather/disease/market icons — a journey from field to market.

---

## 📄 SLIDE 2 — THE PROBLEM

**Slide Heading:**
```
What Problems Do Indian Farmers Face?
```

**Bullet Points:**
```
🌾 Crop Selection — Which crop is suitable for my land this season?
🌦️ Weather Uncertainty — When should I irrigate or perform farm activities?
🧪 Fertilizer Confusion — What nutrient management is appropriate for my crop stage?
📷 Disease Identification — What is affecting my crop and how do I treat it?
💰 Market Uncertainty — Where can I get a better selling opportunity for my harvest?
```

**Key Statement (bottom of slide):**
```
Agricultural information exists, but it is scattered, technical and difficult to convert into timely decisions.
```

**Supporting Context (optional small text):**
```
More than 50% of Indian households depend on agriculture. Uncertain weather, pest outbreaks and price fluctuations directly impact farmer income.
```

---

## 📄 SLIDE 3 — PROBLEM ANALYSIS

**Slide Heading:**
```
Why Does This Problem Matter?
```

**Bullet Points:**
```
📉 Unpredictable weather patterns are increasing crop loss risk
💧 Inefficient irrigation wastes water and raises costs
🦠 Delayed disease detection reduces crop yield significantly
🏷️ Farmers often sell at lower prices due to lack of market information
📱 Existing information is scattered across sources and not farmer-friendly
```

**Key Statement (bottom of slide):**
```
The gap is not a lack of data — it is the lack of a simple, personalized decision-making tool for the farmer.
```

**Visual suggestion:** Small icons beside each point; a broken connection diagram between "Data" → "Farmer".

---

## 📄 SLIDE 4 — OUR SOLUTION

**Slide Heading:**
```
Meet FarmSathi
```

**One-line explanation:**
```
An AI-powered farming assistant that converts agricultural and market data into simple, personalized actions.
```

**Solution Diagram (draw as boxes with arrows in Canva):**

```
        👨‍🌾 Farmer
           ↓
   Simple Information
   (Location + Crop)
           ↓
      🤖 FarmSathi AI
           ↓
 ┌─────────┼─────────┐
 ↓         ↓         ↓
Weather  Crop      Disease
 ↓         ↓         ↓
Irrigation Fertilizer Health
           ↓
      💰 Market Prices
           ↓
   Better Farmer Decision
```

**Key Statement (bottom of slide):**
```
FarmSathi = Crop Advisory + Crop Health + Market Intelligence in one simple platform.
```

---

## 📄 SLIDE 5 — HOW OUR SYSTEM WORKS

**Slide Heading:**
```
How FarmSathi Works
```

**Workflow (draw as vertical flow with arrows/boxes in Canva):**

```
      Farmer
        ↓
Location + Crop + Farm Stage
        ↓
   Data Collection
  ├── Weather Forecast (Open-Meteo API)
  ├── Crop & Soil Database
  ├── Market Price Data
  └── Optional Leaf Photo / Soil Report
        ↓
   AI + Decision Engine
        ↓
Personalized Recommendations
        ↓
   Simple Farmer Dashboard
```

**Key Statement (bottom of slide):**
```
No complex inputs. No technical knowledge required. Just a few simple choices, and FarmSathi provides clear guidance.
```

---

## 📄 SLIDE 6 — FEATURE: CROP RECOMMENDATION  *(Diagram Slide)*

**Slide Heading:**
```
🌾 Before Farming — Crop Recommendation
```

**Inputs (left side boxes):**
```
📍 Location / District
🌦️ Season
🧱 Soil Type
💧 Water Availability
```

**Process (middle arrow):**
```
ML Model (Scikit-learn)
        ↓
Scoring Engine
```

**Output (right side boxes):**
```
🥇 Recommended Crop 1 — [e.g., Onion] + Why
🥈 Recommended Crop 2 — [e.g., Wheat] + Why
🥉 Recommended Crop 3 — [e.g., Maize] + Why
```

**Example output text:**
```
For Nashik, Rabi season, black soil, medium water:
🥇 Onion — suits black soil & temperature range
🥈 Wheat — good market demand this season
🥉 Maize — low water requirement
```

**Bottom note:**
```
Each recommendation includes a simple reason, so the farmer understands WHY a crop was suggested.
```

---

## 📄 SLIDE 7 — FEATURE: WEATHER + SMART IRRIGATION

**Slide Heading:**
```
🌦️ During Farming — Weather + Smart Irrigation
```

**Example Dashboard Output:**
```
📍 Location: Nashik
🌡️ Temperature: 31°C
🌧️ Rain Probability Today: 80%
Tomorrow Forecast: Light Rain Expected
```

**Recommendation (highlight box):**
```
💧 Irrigation Advice: DELAY irrigation today —
Rain expected tomorrow can provide the water.
```

**How It Works (bullet points):**
```
✅ Combines weather forecast + crop stage + recent irrigation
✅ No expensive sensors required
✅ Gives a simple answer: Irrigate / Don't Irrigate / Delay
✅ Saves water and reduces labour cost
```

**Key Statement:**
```
Smart irrigation without complex hardware — just intelligent decision-making from free public weather data.
```

---

## 📄 SLIDE 8 — FEATURE: AI DISEASE DETECTION  *(Diagram Slide)*

**Slide Heading:**
```
📷 AI Crop Disease Detection
```

**Flow (draw as boxes with arrows):**

```
📷 Farmer Uploads Leaf Photo
        ↓
   Image Processing
        ↓
 🤖 MobileNetV2 CNN Model
   (trained on PlantVillage dataset)
        ↓
   Disease Prediction
        ↓
Disease Name + Confidence % + Treatment Guidance
```

**Example Output:**
```
Crop: Tomato
Possible Disease: Early Blight
Confidence: 87%
[ View Treatment Guidance ]
```

**Treatment guidance example (small box):**
```
➜ Remove affected leaves
➜ Apply recommended fungicide (copper-based)
➜ Avoid overhead watering
```

**Bottom note:**
```
Model trained on publicly available PlantVillage dataset. Confidence score shown so farmers know the certainty level.
```

---

## 📄 SLIDE 9 — FEATURE: FERTILIZER & SOIL GUIDANCE

**Slide Heading:**
```
🧪 Fertilizer & Soil Guidance — Simple for Farmers
```

**How it works (bullet flow):**
```
Crop → Tomato
Stage → Flowering
Soil Report → Optional
```

**If soil report is available:**
```
📄 Upload Soil Report
        ↓
Extract N / P / K / pH values
        ↓
Personalized fertilizer recommendation
```

**If no soil report:**
```
Provide general crop-stage guidance:
┌────────────────────────────────────┐
│ Flowering stage: Apply potash-rich │
│ fertilizer; reduce nitrogen.       │
└────────────────────────────────────┘
```

**Key Statement (bottom):**
```
Farmers are never forced to provide technical data. Guidance works with or without a soil report.
```

---

## 📄 SLIDE 10 — FEATURE: MARKET INTELLIGENCE

**Slide Heading:**
```
💰 After Harvest — Market Intelligence
```

**Example market comparison:**
```
        🧅 ONION (Per Quintal)

Market A (Nashik)      ₹2,400
Market B (Lasalgaon)   ₹2,650  ← Best Net Price
Market C (Pune)        ₹2,300

Net Value = Market Price − Transport − Charges
```

**Features (bullet points):**
```
📈 Price trend information
📍 Nearby market comparison
🏛️ Transport & charges considered in net value
✅ We use reported market data — we don't decide prices
```

**Key Statement (bottom):**
```
Every rupee matters. FarmSathi helps farmers find the best selling opportunity nearby.
```

---

## 📄 SLIDE 11 — TECHNOLOGY STACK & ARCHITECTURE

**Slide Heading:**
```
Technology Stack & Architecture
```

**Architecture Diagram (draw as boxes):**

```
             FRONTEND
        HTML / CSS / JavaScript
                ↓
            FastAPI (Python)
                ↓
 ┌──────────┬──────────┬──────────┐
 ↓          ↓          ↓          ↓
AI/ML     Weather    Market     Database
Model      API        Data      (SQLite)
 ↓          ↓          ↓          ↓
 └──────────┴──────────┴──────────┘
                ↓
         Farmer Dashboard
```

**Technology list (6-8 items max):**
```
✅ Python + FastAPI (Backend API)
✅ HTML / CSS / JavaScript (Frontend)
✅ Scikit-learn (Crop Recommendation ML)
✅ TensorFlow / MobileNetV2 (Disease Detection CNN)
✅ Open-Meteo API (Free Weather Data — no API key)
✅ SQLite (Lightweight Database)
✅ Google Colab (Model Training — free T4 GPU)
```

**Bottom note:**
```
100% free & open-source stack — no paid services required for the prototype.
```

---

## 📄 SLIDE 12 — INNOVATION, IMPACT & ROADMAP

**Slide Heading:**
```
Why FarmSathi Is Different + Expected Impact
```

**Innovation — 5 points:**
```
🌐 1. No specialized hardware — works without sensors
🧑‍🌾 2. Farmer-friendly — no technical knowledge required
🤖 3. AI-powered — disease detection + crop recommendations
💰 4. Seed-to-Sale — crop planning to market intelligence
🌍 5. Scalable — can expand across crops, regions and languages
```

**Before → After:**
```
Before:  ❌ Scattered info ❌ Technical data ❌ Difficult decisions
After:   ✅ Simple advice ✅ Personalized decisions ✅ Better market access
```

**Expected Impact:**
```
🚀 Better crop decisions → higher yield
💧 Water saved through smart irrigation
🦠 Early disease detection → less crop loss
💰 Better market prices → increased farmer income
```

**Implementation Roadmap (small timeline):**
```
Round 1 (Now)     → Ideation & Design
Round 2 (14–15 Aug) → Working Prototype + Models
Finale (16 Aug)   → Live Demonstration
Post-Hackathon    → Regional languages, mobile app, more crops & models
```

**Future Scope:**
```
📱 Mobile Application
🌐 Hindi + Regional Language Support
🧠 More crop models & disease types
🤝 Government scheme & subsidy integration
📊 Credit/loan eligibility insights for farmers
```

**Closing line:**
```
🌾 FarmSathi
From Seed to Sale — One AI Assistant for Smarter Farming.
```

---

## ⏰ Round 1 Checklist (Before Submitting)

- [ ] All 12 slides filled with content above
- [ ] Team Name, Team Members, College entered
- [ ] Diagrams drawn on slides 6 & 8 (use the flows above)
- [ ] Text fits within boxes (no overflow)
- [ ] Exported as PPTX or PDF
- [ ] Team Leader submits on Unstop before **12 August 2026, 11:59 PM IST**
- [ ] Verify submission recorded on Unstop

---

*Generated for NexBuildOn Hack 2026 — Problem Statement 7: Smart Agriculture*