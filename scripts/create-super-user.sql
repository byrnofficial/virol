-- ==========================================
-- Create Super User Test Account with Credits
-- ==========================================
-- Run this SQL in your Supabase SQL Editor

-- First, create the user via the Supabase Auth API or manually insert into auth.users
-- You can use the Supabase Dashboard or API to create a user

-- After creating the user, run this to add their credits:

DO $$
DECLARE
    new_user_id UUID := '00000000-0000-0000-0000-000000000001'; -- Change to actual user UUID
    new_user_email TEXT := 'test@virol.io';
BEGIN
    -- Insert or update user in the users table with 10,000 credits
    INSERT INTO public.users (
        id,
        email,
        credits,
        monthly_credits,
        subscription_tier,
        subscription_status,
        created_at,
        updated_at,
        is_admin,
        low_credit_alert_sent
    ) VALUES (
        new_user_id,
        new_user_email,
        10000,  -- Total top-up credits
        10000,  -- Monthly credits
        'agency',  -- Subscription tier
        'active',  -- Subscription status
        NOW(),
        NOW(),
        TRUE,  -- Is admin
        FALSE
    )
    ON CONFLICT (id) DO UPDATE SET
        credits = 10000,
        monthly_credits = 10000,
        subscription_tier = 'agency',
        subscription_status = 'active',
        is_admin = TRUE,
        updated_at = NOW();

    -- Log the transaction
    INSERT INTO public.credit_transactions (
        user_id,
        amount,
        feature,
        metadata,
        created_at
    ) VALUES (
        new_user_id,
        10000,
        'Super User Setup',
        jsonb_build_object('type', 'admin_setup', 'note', 'Initial credits for test account'),
        NOW()
    );

    RAISE NOTICE 'Super user account created/updated with 10,000 credits';
END $$;

-- Alternative: Direct INSERT without DO block (for simpler execution)
-- Uncomment and modify the user_id below if you prefer:

/*
INSERT INTO public.users (
    id,
    email,
    credits,
    monthly_credits,
    subscription_tier,
    subscription_status,
    created_at,
    updated_at,
    is_admin,
    low_credit_alert_sent
) VALUES (
    '00000000-0000-0000-0000-000000000001', -- REPLACE WITH ACTUAL USER UUID
    'test@virol.io',
    10000,
    10000,
    'agency',
    'active',
    NOW(),
    NOW(),
    TRUE,
    FALSE
)
ON CONFLICT (id) DO UPDATE SET
    credits = 10000,
    monthly_credits = 10000,
    subscription_tier = 'agency',
    subscription_status = 'active',
    is_admin = TRUE,
    updated_at = NOW();
*/

-- Create credit transaction log
/*
INSERT INTO public.credit_transactions (
    user_id,
    amount,
    feature,
    metadata,
    created_at
) VALUES (
    '00000000-0000-0000-0000-000000000001',
    10000,
    'Super User Setup',
    '{"type": "admin_setup", "note": "Initial credits for test account"}',
    NOW()
);
*/
