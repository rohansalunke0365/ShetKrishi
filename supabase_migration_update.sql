-- ============================================================
-- FarmSathi / Shetkrishi — COMPLETE DATABASE MIGRATION (ALL-IN-ONE)
-- Run in: Supabase Dashboard → SQL Editor → New Query → Run
-- Safe to re-run: uses IF NOT EXISTS everywhere
-- ============================================================

-- ============ 1. CORE TABLES ============

CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT UNIQUE NOT NULL,
    full_name TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    village TEXT DEFAULT '',
    block TEXT DEFAULT '',
    district TEXT DEFAULT '',
    state TEXT DEFAULT '',
    soil_type TEXT DEFAULT '',
    water_availability TEXT DEFAULT '',
    area_acres NUMERIC DEFAULT 0,
    preferred_language TEXT DEFAULT 'en',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS farms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    farm_name TEXT DEFAULT '',
    village TEXT DEFAULT '',
    block TEXT DEFAULT '',
    district TEXT DEFAULT '',
    state TEXT DEFAULT '',
    total_area_acres NUMERIC DEFAULT 0,
    soil_type TEXT DEFAULT '',
    water_availability TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS crops (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    farm_id TEXT DEFAULT '',
    crop_name TEXT NOT NULL,
    variety TEXT DEFAULT '',
    planted_date DATE,
    expected_harvest_date DATE,
    crop_stage TEXT DEFAULT 'vegetative',
    area_acres NUMERIC DEFAULT 0,
    soil_type TEXT DEFAULT '',
    water_availability TEXT DEFAULT '',
    season TEXT DEFAULT '',
    status TEXT DEFAULT 'active',
    harvested_at TIMESTAMPTZ,
    ended_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS market_prices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    commodity TEXT NOT NULL,
    variety TEXT DEFAULT '',
    market TEXT DEFAULT '',
    district TEXT DEFAULT '',
    state TEXT DEFAULT '',
    min_price NUMERIC DEFAULT 0,
    max_price NUMERIC DEFAULT 0,
    modal_price NUMERIC DEFAULT 0,
    price_date DATE,
    fetched_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_farms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    farm_id TEXT DEFAULT '',
    crop_id TEXT DEFAULT '',
    area_acres NUMERIC DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ 2. FARMER CONNECT (Social Platform) ============

CREATE TABLE IF NOT EXISTS posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    post_type TEXT DEFAULT 'general',
    title TEXT DEFAULT '',
    content TEXT DEFAULT '',
    crop_name TEXT DEFAULT '',
    disease_name TEXT DEFAULT '',
    symptoms TEXT DEFAULT '',
    image_url TEXT DEFAULT '',
    location TEXT DEFAULT '',
    village TEXT DEFAULT '',
    block TEXT DEFAULT '',
    district TEXT DEFAULT '',
    state TEXT DEFAULT '',
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    content TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS post_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (post_id, user_id)
);

-- ============ 3. FARM ECONOMY ============

CREATE TABLE IF NOT EXISTS expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    farm_id TEXT DEFAULT '',
    crop_id TEXT DEFAULT '',
    item_name TEXT NOT NULL,
    category TEXT DEFAULT 'other',
    amount NUMERIC DEFAULT 0,
    date DATE,
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS revenues (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    farm_id TEXT DEFAULT '',
    crop_id TEXT DEFAULT '',
    quantity NUMERIC DEFAULT 0,
    unit TEXT DEFAULT 'kg',
    price_per_unit NUMERIC DEFAULT 0,
    total_amount NUMERIC DEFAULT 0,
    date DATE,
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ 4. CROP COMPARISON ============

CREATE TABLE IF NOT EXISTS crop_comparisons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    crop_id TEXT DEFAULT '',
    crop_name TEXT DEFAULT '',
    season TEXT DEFAULT '',
    duration_months NUMERIC DEFAULT 0,
    total_expenses NUMERIC DEFAULT 0,
    total_revenue NUMERIC DEFAULT 0,
    profit NUMERIC DEFAULT 0,
    roi_percent NUMERIC DEFAULT 0,
    recommendation TEXT DEFAULT '',
    compared_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ 5. DISEASE DETECTION ============

CREATE TABLE IF NOT EXISTS disease_detections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT DEFAULT '',
    crop_name TEXT DEFAULT '',
    disease_name TEXT DEFAULT '',
    confidence NUMERIC DEFAULT 0,
    symptoms TEXT DEFAULT '',
    treatment TEXT DEFAULT '',
    prevention TEXT DEFAULT '',
    image_url TEXT DEFAULT '',
    model_used TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ 6. AI IRRIGATION PLANS (NEW) ============

CREATE TABLE IF NOT EXISTS irrigation_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    crop_id TEXT DEFAULT '',
    village TEXT DEFAULT '',
    district TEXT DEFAULT '',
    state TEXT DEFAULT '',
    crop_name TEXT DEFAULT '',
    crop_stage TEXT DEFAULT '',
    moisture TEXT DEFAULT 'normal',
    days_since_irrigation INTEGER DEFAULT 3,
    daily_water_need_mm FLOAT DEFAULT 5,
    recommended_action TEXT DEFAULT '',
    base_advice TEXT DEFAULT '',
    ai_plan TEXT DEFAULT '',
    source TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ 7. ADD MISSING COLUMNS (safe if already exist) ============

ALTER TABLE crops
    ADD COLUMN IF NOT EXISTS harvested_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS ended_at TIMESTAMPTZ;

-- ============ 8. ALL INDEXES ============

CREATE INDEX IF NOT EXISTS idx_posts_village ON posts (village);
CREATE INDEX IF NOT EXISTS idx_posts_district ON posts (district);
CREATE INDEX IF NOT EXISTS idx_posts_type ON posts (post_type);
CREATE INDEX IF NOT EXISTS idx_posts_created ON posts (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_comments_post ON comments (post_id);
CREATE INDEX IF NOT EXISTS idx_post_likes_post ON post_likes (post_id);
CREATE INDEX IF NOT EXISTS idx_post_likes_user ON post_likes (user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_user ON expenses (user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_crop ON expenses (crop_id);
CREATE INDEX IF NOT EXISTS idx_revenues_user ON revenues (user_id);
CREATE INDEX IF NOT EXISTS idx_revenues_crop ON revenues (crop_id);
CREATE INDEX IF NOT EXISTS idx_crop_comp_user ON crop_comparisons (user_id);
CREATE INDEX IF NOT EXISTS idx_disease_user ON disease_detections (user_id);
CREATE INDEX IF NOT EXISTS idx_market_prices_state ON market_prices (state);
CREATE INDEX IF NOT EXISTS idx_market_prices_district ON market_prices (district);
CREATE INDEX IF NOT EXISTS idx_crops_user_status ON crops (user_id, status);
CREATE INDEX IF NOT EXISTS idx_crops_user_stage ON crops (user_id, crop_stage);
CREATE INDEX IF NOT EXISTS idx_irrigation_plans_user ON irrigation_plans (user_id);
CREATE INDEX IF NOT EXISTS idx_irrigation_plans_created ON irrigation_plans (created_at DESC);

-- ============ 9. BACKFILL NULL STAGES ============

UPDATE crops
SET crop_stage = 'vegetative'
WHERE crop_stage IS NULL OR crop_stage = '';

-- ============ 10. ROW LEVEL SECURITY ============

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE revenues ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'posts' AND policyname = 'posts_read') THEN
        CREATE POLICY posts_read ON posts FOR SELECT USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'posts' AND policyname = 'posts_insert') THEN
        CREATE POLICY posts_insert ON posts FOR INSERT WITH CHECK (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'comments' AND policyname = 'comments_read') THEN
        CREATE POLICY comments_read ON comments FOR SELECT USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'comments' AND policyname = 'comments_insert') THEN
        CREATE POLICY comments_insert ON comments FOR INSERT WITH CHECK (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'post_likes' AND policyname = 'likes_all') THEN
        CREATE POLICY likes_all ON post_likes FOR ALL USING (true) WITH CHECK (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'expenses' AND policyname = 'expenses_own') THEN
        CREATE POLICY expenses_own ON expenses FOR ALL USING (user_id = (current_setting('request.jwt.claims', true)::json->>'sub')::uuid) WITH CHECK (user_id = (current_setting('request.jwt.claims', true)::json->>'sub')::uuid);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'revenues' AND policyname = 'revenues_own') THEN
        CREATE POLICY revenues_own ON revenues FOR ALL USING (user_id = (current_setting('request.jwt.claims', true)::json->>'sub')::uuid) WITH CHECK (user_id = (current_setting('request.jwt.claims', true)::json->>'sub')::uuid);
    END IF;
END $$;