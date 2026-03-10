-- Fix for existing users table - Add missing columns
-- Run this if you get 'column does not exist' errors

-- Add missing columns to existing users table
ALTER TABLE public.users 
ADD COLUMN IF NOT EXISTS subscription_status TEXT,
ADD COLUMN IF NOT EXISTS subscription_id TEXT,
ADD COLUMN IF NOT EXISTS low_credit_alert_sent BOOLEAN DEFAULT FALSE;

-- Update existing rows to have default values
UPDATE public.users 
SET subscription_status = 'inactive',
    low_credit_alert_sent = FALSE
WHERE subscription_status IS NULL;

-- Create credit_transactions table if not exists
-- Using uuid_generate_v4() which doesn't need a sequence
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.credit_transactions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    amount INTEGER NOT NULL,
    feature TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_credit_transactions_user_id ON public.credit_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_created_at ON public.credit_transactions(created_at);

-- Enable RLS on credit_transactions
ALTER TABLE public.credit_transactions ENABLE ROW LEVEL SECURITY;

-- Policy for users to view own transactions
DROP POLICY IF EXISTS "Users can view own transactions" ON public.credit_transactions;
CREATE POLICY "Users can view own transactions" ON public.credit_transactions
    FOR SELECT USING (auth.uid() = user_id);

-- Policy for system to insert transactions
DROP POLICY IF EXISTS "System can insert transactions" ON public.credit_transactions;
CREATE POLICY "System can insert transactions" ON public.credit_transactions
    FOR INSERT WITH CHECK (true);

-- Grant permissions (no sequence needed for UUID)
GRANT ALL ON public.credit_transactions TO authenticated;
