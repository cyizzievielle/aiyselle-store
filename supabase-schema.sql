-- ============================================================
-- AIYSELLE STORE — SUPABASE SQL SCHEMA
-- Jalankan query ini di SQL Editor dashboard Supabase kamu.
-- ============================================================

-- 1. TABEL ORDERS (Pesanan Masuk, Akun, dan Bukti Pembayaran)
CREATE TABLE IF NOT EXISTS public.orders (
    id TEXT PRIMARY KEY,
    customer_id TEXT NOT NULL DEFAULT 'CUST-001',
    customer_name TEXT NOT NULL,
    customer_wa TEXT NOT NULL,
    customer_email TEXT,
    device TEXT,
    location TEXT,
    product TEXT NOT NULL,
    duration TEXT NOT NULL,
    amount NUMERIC NOT NULL,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'processing', 'done', 'refunded')),
    payment_method TEXT NOT NULL DEFAULT 'QRIS',
    voucher_code TEXT,
    payment_proof_url TEXT,
    proof_uploaded_at TIMESTAMPTZ,
    account_username TEXT,
    account_password TEXT,
    account_profile_pin TEXT,
    account_rules TEXT[],
    delivery_method TEXT DEFAULT 'both' CHECK (delivery_method IN ('web', 'wa', 'both')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Indeks untuk pencarian cepat
CREATE INDEX IF NOT EXISTS idx_orders_customer_wa ON public.orders (customer_wa);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders (status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders (created_at DESC);

-- 2. TABEL CUSTOMERS (Data Pelanggan Setia)
CREATE TABLE IF NOT EXISTS public.customers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    wa TEXT NOT NULL UNIQUE,
    email TEXT,
    join_date TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. TABEL VOUCHERS (Kupon Diskon)
CREATE TABLE IF NOT EXISTS public.vouchers (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    discount_amount NUMERIC NOT NULL DEFAULT 0,
    discount_percent NUMERIC NOT NULL DEFAULT 0,
    min_purchase NUMERIC NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Contoh default voucher Aiyselle Store
INSERT INTO public.vouchers (id, code, discount_amount, discount_percent, min_purchase, is_active)
VALUES 
    ('vouch_1', 'AIYSELLE5K', 5000, 0, 20000, true),
    ('vouch_2', 'CISA10K', 10000, 0, 50000, true)
ON CONFLICT (code) DO NOTHING;

-- 4. TABEL X_LEADS (Social Listening & Peluang Jual di 𝕏)
CREATE TABLE IF NOT EXISTS public.x_leads (
    id TEXT PRIMARY KEY,
    keyword TEXT NOT NULL,
    author_username TEXT NOT NULL,
    author_name TEXT,
    tweet_text TEXT NOT NULL,
    tweet_url TEXT,
    posted_at TIMESTAMPTZ,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'ignored')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4B. TABEL CUSTOMER_ACCOUNTS (Akun Login Pelanggan Lintas Perangkat)
CREATE TABLE IF NOT EXISTS public.customer_accounts (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL,
    phone TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    avatar TEXT DEFAULT '🌸',
    banner TEXT DEFAULT 'strawberry-matcha',
    wa_verified BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_customer_accounts_username ON public.customer_accounts (username);
CREATE INDEX IF NOT EXISTS idx_customer_accounts_phone ON public.customer_accounts (phone);

-- 4C. TABEL WEBSITE_ORDERS (Order Custom Website, Form Data & Invoice Privat)
CREATE TABLE IF NOT EXISTS public.website_orders (
    id TEXT PRIMARY KEY,
    store_name TEXT NOT NULL,
    web_type TEXT NOT NULL DEFAULT 'store',
    status TEXT NOT NULL DEFAULT 'queued',
    price NUMERIC NOT NULL DEFAULT 90000,
    payload JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_website_orders_created_at ON public.website_orders (created_at DESC);

-- 5. STORAGE BUCKET: payment-proofs (Penyimpanan Foto Struk Transfer)
INSERT INTO storage.buckets (id, name, public)
VALUES ('payment-proofs', 'payment-proofs', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Policy agar customer bisa upload dan publik bisa melihat bukti transfer
DROP POLICY IF EXISTS "Public Read Payment Proofs" ON storage.objects;
CREATE POLICY "Public Read Payment Proofs"
ON storage.objects FOR SELECT
USING (bucket_id = 'payment-proofs');

DROP POLICY IF EXISTS "Public Upload Payment Proofs" ON storage.objects;
CREATE POLICY "Public Upload Payment Proofs"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'payment-proofs');

-- 6. REALTIME: Aktifkan notifikasi realtime untuk tabel orders
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;

-- 7. ROW LEVEL SECURITY (RLS)
-- Untuk toko publik Aiyselle Store (bisa disesuaikan jika ingin mengaktifkan Supabase Auth)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vouchers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.x_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_orders ENABLE ROW LEVEL SECURITY;

-- Policy agar web customer & admin bisa read/write
CREATE POLICY "Allow public read-write orders" ON public.orders FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write vouchers" ON public.vouchers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write customers" ON public.customers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write x_leads" ON public.x_leads FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write customer_accounts" ON public.customer_accounts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write website_orders" ON public.website_orders FOR ALL USING (true) WITH CHECK (true);
