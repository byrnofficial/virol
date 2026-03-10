-- VIROL Final Schema - Safe to re-run
-- Handles already-existing objects gracefully

-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Add missing columns to existing users table (safe to re-run)
DO $$
BEGIN
    -- Add columns one by one with individual checks
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_schema = 'public' AND table_name = 'users' AND column_name = 'subscription_status') THEN
        ALTER TABLE public.users ADD COLUMN subscription_status TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_schema = 'public' AND table_name = 'users' AND column_name = 'subscription_id') THEN
        ALTER TABLE public.users ADD COLUMN subscription_id TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_schema = 'public' AND table_name = 'users' AND column_name = 'low_credit_alert_sent') THEN
        ALTER TABLE public.users ADD COLUMN low_credit_alert_sent BOOLEAN DEFAULT FALSE;
    END IF;
END $$;

-- 3. Set default values for existing rows
UPDATE public.users 
SET subscription_status = COALESCE(subscription_status, 'inactive'),
    low_credit_alert_sent = COALESCE(low_credit_alert_sent, FALSE)
WHERE subscription_status IS NULL OR low_credit_alert_sent IS NULL;

-- 4. Create credit_transactions table if not exists
CREATE TABLE IF NOT EXISTS public.credit_transactions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    amount INTEGER NOT NULL,
    feature TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Create indexes
CREATE INDEX IF NOT EXISTS idx_credit_transactions_user_id ON public.credit_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_created_at ON public.credit_transactions(created_at);
CREATE INDEX IF NOT EXISTS idx_users_subscription_status ON public.users(subscription_status);

-- 6. Enable RLS
ALTER TABLE public.credit_transactions ENABLE ROW LEVEL SECURITY;

-- 7. Create policies (only if not exists)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' AND tablename = 'credit_transactions' AND policyname = 'Users can view own transactions'
    ) THEN
        CREATE POLICY "Users can view own transactions" ON public.credit_transactions
            FOR SELECT USING (auth.uid() = user_id);
    END IF;
    
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE schemaname = 'public' AND tablename = 'credit_transactions' AND policyname = 'System can insert transactions'
    ) THEN
        CREATE POLICY "System can insert transactions" ON public.credit_transactions
            FOR INSERT WITH CHECK (true);
    END IF;
END $$;

-- 8. Grant permissions
GRANT ALL ON public.credit_transactions TO authenticated;

-- 9. Create helper functions
CREATE OR REPLACE FUNCTION public.add_credits(p_user_id UUID, p_amount INTEGER)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE public.users
    SET credits = credits + p_amount,
        updated_at = NOW()
    WHERE id = p_user_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.deduct_credits(p_user_id UUID, p_amount INTEGER)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_total_credits INTEGER;
    v_monthly_credits INTEGER;
    v_purchased_credits INTEGER;
    v_remaining INTEGER;
BEGIN
    SELECT monthly_credits, credits 
    INTO v_monthly_credits, v_purchased_credits
    FROM public.users 
    WHERE id = p_user_id;
    
    v_total_credits := COALESCE(v_monthly_credits, 0) + COALESCE(v_purchased_credits, 0);
    
    IF v_total_credits < p_amount THEN
        RETURN FALSE;
    END IF;
    
    v_remaining := p_amount;
    
    IF v_monthly_credits >= p_amount THEN
        v_monthly_credits := v_monthly_credits - p_amount;
        v_remaining := 0;
    ELSE
        v_remaining := v_remaining - v_monthly_credits;
        v_monthly_credits := 0;
        v_purchased_credits := v_purchased_credits - v_remaining;
    END IF;
    
    UPDATE public.users
    SET monthly_credits = v_monthly_credits,
        credits = v_purchased_credits,
        updated_at = NOW()
    WHERE id = p_user_id;
    
    RETURN TRUE;
END;
$$;

-- 10. Create trigger function and trigger
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    INSERT INTO public.users (id, email, monthly_credits, created_at, updated_at)
    VALUES (NEW.id, NEW.email, 50, NOW(), NOW())
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();
