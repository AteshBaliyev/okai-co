-- 02_rls_policies.sql
-- Row Level Security (RLS) policies for Okai.co

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_logs ENABLE ROW LEVEL SECURITY;

-- Profiles Security Policies
CREATE POLICY "Users can view own profile" 
    ON public.profiles FOR SELECT 
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
    ON public.profiles FOR UPDATE 
    USING (auth.uid() = id);

-- Stores Security Policies
CREATE POLICY "Users can view own stores" 
    ON public.stores FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own stores" 
    ON public.stores FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own stores" 
    ON public.stores FOR UPDATE 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own stores" 
    ON public.stores FOR DELETE 
    USING (auth.uid() = user_id);

-- Products Security Policies
CREATE POLICY "Users can view own products" 
    ON public.products FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own products" 
    ON public.products FOR ALL 
    USING (auth.uid() = user_id);

-- Listings Security Policies (Join via store)
CREATE POLICY "Users can manage listings of their stores" 
    ON public.listings FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM public.stores 
            WHERE stores.id = listings.store_id 
            AND stores.user_id = auth.uid()
        )
    );

-- Orders Security Policies
CREATE POLICY "Users can view own orders" 
    ON public.orders FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert/update own orders" 
    ON public.orders FOR ALL 
    USING (auth.uid() = user_id);

-- AI Logs Security Policies
CREATE POLICY "Users can view own AI logs" 
    ON public.ai_logs FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own AI logs" 
    ON public.ai_logs FOR INSERT 
    WITH CHECK (auth.uid() = user_id);
