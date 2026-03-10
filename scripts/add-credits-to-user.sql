-- ==========================================
-- Add Credits to Existing User
-- 
-- HOW TO USE:
-- 1. Find the user's UUID from Supabase Dashboard → Authentication → Users
-- 2. Replace the UUID below (keep the quotes)
-- 3. Run this script
-- ==========================================

-- Set the user ID you want to give credits to
DO $$
DECLARE
  target_user_id UUID := '00000000-0000-0000-0000-000000000000'; -- REPLACE WITH ACTUAL UUID
  user_exists BOOLEAN;
BEGIN
  -- Check if the placeholder is still there
  IF target_user_id = '00000000-0000-0000-0000-000000000000'::UUID THEN
    RAISE NOTICE 'ERROR: You must replace the placeholder UUID with an actual user UUID from Supabase';
    RAISE NOTICE 'Go to Supabase Dashboard → Authentication → Users and copy a user ID';
    RETURN;
  END IF;

  -- Check if user exists
  SELECT EXISTS(SELECT 1 FROM users WHERE id = target_user_id) INTO user_exists;
  
  IF NOT user_exists THEN
    RAISE NOTICE 'ERROR: User % does not exist in the users table', target_user_id;
    RAISE NOTICE 'Make sure the user has signed up first';
    RETURN;
  END IF;

  -- Update user with super user credits
  UPDATE users 
  SET 
    credits = 100000,
    monthly_credits = 50000,
    subscription_tier = 'agency',
    subscription_status = 'active',
    is_super_user = true,
    updated_at = NOW()
  WHERE id = target_user_id;

  -- Add transaction record
  INSERT INTO credit_transactions (
    user_id,
    amount,
    feature,
    metadata,
    created_at
  ) VALUES (
    target_user_id,
    100000,
    'Super User Setup',
    '{"type": "initial_grant", "reason": "super_user_account"}'::jsonb,
    NOW()
  );

  RAISE NOTICE 'SUCCESS: User % now has 100K credits and agency subscription!', target_user_id;
END $$;

-- ==========================================
-- Alternative: Simple UPDATE statements
-- Copy and modify these with your actual UUIDs:
-- ==========================================

-- Example (replace with real UUID):
-- UPDATE users SET credits = 100000, monthly_credits = 50000, subscription_tier = 'agency', subscription_status = 'active' 
-- WHERE id = '12345678-1234-1234-1234-123456789012';

-- To check existing users:
-- SELECT id, email FROM users LIMIT 10;
