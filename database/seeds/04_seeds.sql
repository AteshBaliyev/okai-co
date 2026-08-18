-- 04_seeds.sql
-- Seed mock data for local testing in Okai.co

-- Insert test profile (matching a mock auth user UUID)
INSERT INTO public.profiles (id, email, full_name, company_name, plan_tier)
VALUES 
('00000000-0000-0000-0000-000000000001', 'demo@okai.co', 'Emin Aliyev', 'Emin Tech Store', 'pro')
ON CONFLICT (id) DO NOTHING;

-- Insert Mock Connected Stores
INSERT INTO public.stores (id, user_id, platform, store_name, domain_or_seller_id, access_token, status)
VALUES 
('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'shopify', 'Emin's Tech Boutique', 'emins-tech.myshopify.com', 'shpat_mocktoken12345', 'active'),
('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'ebay', 'Emin_Global_Deals', 'emindeals_ebay', 'v^1.1#mock_ebay_token_6789', 'active')
ON CONFLICT (id) DO NOTHING;

-- Insert Mock Master Products
INSERT INTO public.products (id, user_id, title, description, sku, price, cost_price, quantity, category, images)
VALUES 
(
    '20000000-0000-0000-0000-000000000001', 
    '00000000-0000-0000-0000-000000000001', 
    'Ergonomic Wireless Mechanical Keyboard', 
    'High-performance RGB backlit wireless mechanical keyboard designed for coders and creators.', 
    'KEY-RGB-001', 
    89.99, 
    45.00, 
    150, 
    'Electronics', 
    '["https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"]'::jsonb
),
(
    '20000000-0000-0000-0000-000000000002', 
    '00000000-0000-0000-0000-000000000001', 
    'Ultra Noise-Canceling Wireless Headphones', 
    'Premium active noise canceling headphones with 40-hour battery life and spatial audio.', 
    'AUD-ANC-002', 
    149.50, 
    70.00, 
    85, 
    'Audio', 
    '["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"]'::jsonb
)
ON CONFLICT (id) DO NOTHING;

-- Insert Mock Platform Listings
INSERT INTO public.listings (product_id, store_id, platform, external_listing_id, listing_title, listing_price, quantity, status, platform_url)
VALUES 
(
    '20000000-0000-0000-0000-000000000001', 
    '10000000-0000-0000-0000-000000000001', 
    'shopify', 
    'shp_89234712', 
    'Ergonomic Wireless Mechanical Keyboard (RGB)', 
    89.99, 
    150, 
    'active', 
    'https://emins-tech.myshopify.com/products/key-rgb-001'
),
(
    '20000000-0000-0000-0000-000000000001', 
    '10000000-0000-0000-0000-000000000002', 
    'ebay', 
    'ebay_3349817234', 
    'New Ergonomic Wireless Mechanical Keyboard RGB Backlit', 
    94.99, 
    150, 
    'active', 
    'https://www.ebay.com/itm/3349817234'
)
ON CONFLICT DO NOTHING;
