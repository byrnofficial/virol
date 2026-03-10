-- ==========================================
-- Create Test Users with Credits
-- Run this AFTER running database-migration.sql
-- ==========================================

-- Note: You must create auth users first via Supabase Dashboard or API
-- Then update the UUIDs below to match the auth user IDs

-- ==========================================
-- SUPER USER ACCOUNT
-- 100K Credits + 50K Monthly + Agency Tier
-- ==========================================

-- Replace 'YOUR_SUPER_USER_UUID' with the actual auth user UUID
INSERT INTO users (
  id,
  email,
  credits,
  monthly_credits,
  subscription_tier,
  subscription_status,
  is_super_user,
  created_at,
  updated_at
)
VALUES (
  'YOUR_SUPER_USER_UUID',  -- <-- REPLACE THIS
  'superuser@virol.test',
  100000,
  50000,
  'agency',
  'active',
  true,
  NOW(),
  NOW()
)
ON CONFLICT (id) DO UPDATE SET
  credits = EXCLUDED.credits,
  monthly_credits = EXCLUDED.monthly_credits,
  subscription_tier = EXCLUDED.subscription_tier,
  subscription_status = EXCLUDED.subscription_status,
  is_super_user = EXCLUDED.is_super_user,
  updated_at = NOW();

-- Add credit transaction for super user
INSERT INTO credit_transactions (
  user_id,
  amount,
  feature,
  metadata,
  created_at
)
SELECT 
  'YOUR_SUPER_USER_UUID',  -- <-- REPLACE THIS
  100000,
  'Super User Setup',
  '{"type": "initial_grant", "reason": "super_user_account"}'::jsonb,
  NOW()
WHERE EXISTS (SELECT 1 FROM users WHERE id = 'YOUR_SUPER_USER_UUID')  -- <-- REPLACE THIS
ON CONFLICT DO NOTHING;

-- ==========================================
-- REGULAR TEST USER
-- 5K Credits + 1K Monthly + Starter Tier  
-- ==========================================

-- Replace 'YOUR_TEST_USER_UUID' with the actual auth user UUID
INSERT INTO users (
  id,
  email,
  credits,
  monthly_credits,
  subscription_tier,
  subscription_status,
  is_super_user,
  created_at,
  updated_at
)
VALUES (
  'YOUR_TEST_USER_UUID',  -- <-- REPLACE THIS
  'testuser@virol.test',
  5000,
  1000,
  'starter',
  'active',
  false,
  NOW(),
  NOW()
)
ON CONFLICT (id) DO UPDATE SET
  credits = EXCLUDED.credits,
  monthly_credits = EXCLUDED.monthly_credits,
  subscription_tier = EXCLUDED.subscription_tier,
  subscription_status = EXCLUDED.subscription_status,
  updated_at = NOW();

-- Add credit transaction for test user
INSERT INTO credit_transactions (
  user_id,
  amount,
  feature,
  metadata,
  created_at
)
SELECT 
  'YOUR_TEST_USER_UUID',  -- <-- REPLACE THIS
  5000,
  'Test User Setup',
  '{"type": "initial_grant", "reason": "test_user_account"}'::jsonb,
  NOW()
WHERE EXISTS (SELECT 1 FROM users WHERE id = 'YOUR_TEST_USER_UUID')  -- <-- REPLACE THIS
ON CONFLICT DO NOTHING;

-- ==========================================
-- HOW TO USE:
-- ==========================================
-- 1. Go to Supabase Dashboard → Authentication → Users
-- 2. Click "Add User" or "Invite User"
-- 3. Create users with emails:
--    - superuser@virol.test
--    - testuser@virol.test
-- 4. Copy the UUIDs of created users
-- 5. Replace 'YOUR_SUPER_USER_UUID' and 'YOUR_TEST_USER_UUID' above
-- 6. Run this script
-- ==========================================

SELECT 'Test users created successfully' as status;
