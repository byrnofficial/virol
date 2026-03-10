-- VIROL Credit System Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table with credit tracking
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    credits INTEGER DEFAULT 0, -- Purchased credits (never expire)
    monthly_credits INTEGER DEFAULT 50, -- Free tier monthly credits
    subscription_tier TEXT, -- starter, professional, agency
    subscription_id TEXT, -- Polar subscription ID
    subscription_status TEXT, -- active, cancelled, past_due
    low_credit_alert_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Credit transactions log
CREATE TABLE IF NOT EXISTS public.credit_transactions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    amount INTEGER NOT NULL, -- Positive for purchases, negative for usage
    feature TEXT, -- What the credits were used for
    metadata JSONB DEFAULT '{}', -- Additional transaction data
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_credit_transactions_user_id ON public.credit_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_created_at ON public.credit_transactions(created_at);
CREATE INDEX IF NOT EXISTS idx_users_subscription_status ON public.users(subscription_status);

-- Function to add credits (for webhook handling)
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

-- Function to deduct credits (with validation)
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
    -- Get current balance
    SELECT monthly_credits, credits 
    INTO v_monthly_credits, v_purchased_credits
    FROM public.users 
    WHERE id = p_user_id;
    
    v_total_credits := COALESCE(v_monthly_credits, 0) + COALESCE(v_purchased_credits, 0);
    
    -- Check if enough credits
    IF v_total_credits < p_amount THEN
        RETURN FALSE;
    END IF;
    
    -- Deduct from monthly first, then purchased
    v_remaining := p_amount;
    
    IF v_monthly_credits >= p_amount THEN
        v_monthly_credits := v_monthly_credits - p_amount;
        v_remaining := 0;
    ELSE
        v_remaining := v_remaining - v_monthly_credits;
        v_monthly_credits := 0;
        v_purchased_credits := v_purchased_credits - v_remaining;
    END IF;
    
    -- Update user
    UPDATE public.users
    SET monthly_credits = v_monthly_credits,
        credits = v_purchased_credits,
        updated_at = NOW()
    WHERE id = p_user_id;
    
    RETURN TRUE;
END;
$$;

-- Trigger to create user record on auth signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    INSERT INTO public.users (id, email, monthly_credits, created_at, updated_at)
    VALUES (
        NEW.id, 
        NEW.email, 
        50, -- Free tier: 50 monthly credits
        NOW(), 
        NOW()
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$;

-- Create trigger (remove if exists first to avoid errors)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_transactions ENABLE ROW LEVEL SECURITY;

-- Users can only read/update their own data
CREATE POLICY "Users can view own data" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Users can only view their own transactions
CREATE POLICY "Users can view own transactions" ON public.credit_transactions
    FOR SELECT USING (auth.uid() = user_id);

-- System can insert transactions (for webhooks)
CREATE POLICY "System can insert transactions" ON public.credit_transactions
    FOR INSERT WITH CHECK (true);

-- Grant permissions (no sequence needed for UUID)
GRANT ALL ON public.users TO authenticated;
GRANT ALL ON public.credit_transactions TO authenticated;

-- Comments for documentation
COMMENT ON TABLE public.users IS 'User profiles with credit tracking for VIROL';
COMMENT ON TABLE public.credit_transactions IS 'Log of all credit purchases and usage';
COMMENT ON COLUMN public.users.credits IS 'Purchased credits that never expire';
COMMENT ON COLUMN public.users.monthly_credits IS 'Subscription credits that refresh monthly';
COMMENT ON COLUMN public.users.subscription_tier IS 'Plan tier: starter, professional, agency';
