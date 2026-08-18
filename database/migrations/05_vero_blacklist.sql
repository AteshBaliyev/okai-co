-- 05_vero_blacklist.sql
-- eBay VERO (Verified Rights Owner) Blacklist Schema & Seed Data

CREATE TABLE IF NOT EXISTS public.vero_blacklist (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand_name TEXT UNIQUE NOT NULL,
    risk_level TEXT DEFAULT 'high' CHECK (risk_level IN ('moderate', 'high', 'severe', 'critical')),
    category TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.vero_blacklist ENABLE ROW LEVEL SECURITY;

-- Allow read access to authenticated and anonymous users for VERO verification
CREATE POLICY "Allow public read access to VERO blacklist" 
    ON public.vero_blacklist FOR SELECT 
    USING (true);

-- Seed top high-risk eBay VERO brands
INSERT INTO public.vero_blacklist (brand_name, risk_level, category, notes)
VALUES 
    ('Apple', 'critical', 'Electronics', 'Strict copyright & trademark enforcement. Direct account suspension risk.'),
    ('Sony', 'severe', 'Electronics & Audio', 'Enforces camera, audio, and PlayStation trademarks strictly.'),
    ('Nike', 'critical', 'Fashion & Footwear', 'Counterfeit & unauthorized reseller monitoring.'),
    ('Adidas', 'severe', 'Fashion & Footwear', 'Strict trademark monitoring.'),
    ('Bose', 'critical', 'Audio', 'Authorized distributor program only.'),
    ('Samsung', 'high', 'Electronics', 'Serial number & warranty reseller enforcement.'),
    ('Dyson', 'critical', 'Home Appliances', 'Enforces patents & trademark images.'),
    ('Lego', 'critical', 'Toys & Games', 'Strict patent and trademark protection.'),
    ('OtterBox', 'critical', 'Mobile Accessories', 'Extremely high VERO enforcement rate on eBay.'),
    ('Rolex', 'critical', 'Watches & Jewelry', 'Immediate account restriction on unauthorized listings.'),
    ('Nintendo', 'severe', 'Gaming', 'Enforces IP and ROM trademarks.'),
    ('Canon', 'high', 'Cameras', 'Authorized seller enforcement.'),
    ('GoPro', 'high', 'Action Cameras', 'Strict image & accessory trademark enforcement.'),
    ('Fitbit', 'high', 'Wearables', 'Enforces trademark rights.'),
    ('PopSockets', 'critical', 'Accessories', 'Patented brand with continuous VERO sweeps.')
ON CONFLICT (brand_name) DO NOTHING;
