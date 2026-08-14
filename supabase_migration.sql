-- ============================================================
-- FarmSathi / Shetkrishi — Supabase Migration
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- Safe to re-run: uses CREATE TABLE IF NOT EXISTS
-- ============================================================

-- ============ EXISTING CORE TABLES (safe if already present) ============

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
    crop_stage TEXT DEFAULT '',
    area_acres NUMERIC DEFAULT 0,
    soil_type TEXT DEFAULT '',
    water_availability TEXT DEFAULT '',
    season TEXT DEFAULT '',
    status TEXT DEFAULT 'active',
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


-- ============ FARMER CONNECT (Social Platform) ============

CREATE TABLE IF NOT EXISTS posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    post_type TEXT DEFAULT 'general',  -- general | crop_update | disease_post | discussion | tip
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

CREATE INDEX IF NOT EXISTS idx_posts_village ON posts (village);
CREATE INDEX IF NOT EXISTS idx_posts_district ON posts (district);
CREATE INDEX IF NOT EXISTS idx_posts_type ON posts (post_type);
CREATE INDEX IF NOT EXISTS idx_posts_created ON posts (created_at DESC);

CREATE TABLE IF NOT EXISTS comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    content TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comments_post ON comments (post_id);

CREATE TABLE IF NOT EXISTS post_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (post_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_post_likes_post ON post_likes (post_id);
CREATE INDEX IF NOT EXISTS idx_post_likes_user ON post_likes (user_id);


-- ============ FARM ECONOMY (Profit/Loss) ============

CREATE TABLE IF NOT EXISTS expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    farm_id TEXT DEFAULT '',
    crop_id TEXT DEFAULT '',
    item_name TEXT NOT NULL,
    category TEXT DEFAULT 'other',  -- seeds | fertilizer | pesticides | labour | irrigation | other
    amount NUMERIC DEFAULT 0,
    date DATE,
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_expenses_user ON expenses (user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_crop ON expenses (crop_id);

CREATE TABLE IF NOT EXISTS revenues (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL,
    farm_id TEXT DEFAULT '',
    crop_id TEXT DEFAULT '',
    quantity NUMERIC DEFAULT 0,
    unit TEXT DEFAULT 'kg',  -- kg | quintal | tons | pieces
    price_per_unit NUMERIC DEFAULT 0,
    total_amount NUMERIC DEFAULT 0,
    date DATE,
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_revenues_user ON revenues (user_id);
CREATE INDEX IF NOT EXISTS idx_revenues_crop ON revenues (crop_id);


-- ============ SMART CROP PROFIT COMPARISON ============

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

CREATE INDEX IF NOT EXISTS idx_crop_comp_user ON crop_comparisons (user_id);


-- ============ DISEASE DETECTION HISTORY ============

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

CREATE INDEX IF NOT EXISTS idx_disease_user ON disease_detections (user_id);


-- ============ STORAGE BUCKET FOR POST IMAGES ============
-- Run this in Supabase Dashboard → Storage → New Bucket:
--   Name: post-images
--   Public: YES
--   File size limit: 5MB
--   Allowed MIME types: image/*

-- ============ ROW LEVEL SECURITY (safe defaults) ============
-- Note: The backend uses the service_role key which bypasses RLS.
-- These policies are for the anon/key role if you enable client auth later.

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