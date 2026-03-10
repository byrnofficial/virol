-- Create a super user test account with 10,000 credits
-- Email: test@virol.io
-- Password: TestPass123!

-- First, insert the user into auth.users (this requires Supabase Admin privileges)
-- Note: This script should be run in the Supabase SQL Editor or via the Supabase CLI

-- Create the user in the public.users table
INSERT INTO public.users (
  id,
  email,
  full_name,
  credits,
  subscription_status,
  created_at,
  updated_at,
  is_super_user
) VALUES (
  '11111111-1111-1111-1111-111111111111',  -- Fixed UUID for test user
  'test@virol.io',
  'Test Super User',
  10000,  -- 10,000 credits
  'active',
  NOW(),
  NOW(),
  TRUE
)
ON CONFLICT (id) DO UPDATE SET
  credits = 10000,
  subscription_status = 'active',
  is_super_user = TRUE,
  updated_at = NOW();

-- Create the user's profile
INSERT INTO public.profiles (
  id,
  user_id,
  avatar_url,
  bio,
  youtube_channel,
  x_handle,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  '11111111-1111-1111-1111-111111111111',
  NULL,
  'I am a test super user with 10,000 credits for testing all features.',
  '@testchannel',
  '@testuser',
  NOW(),
  NOW()
)
ON CONFLICT (user_id) DO UPDATE SET
  bio = 'I am a test super user with 10,000 credits for testing all features.',
  updated_at = NOW();

-- Add credits transaction record
INSERT INTO public.credit_transactions (
  id,
  user_id,
  amount,
  type,
  description,
  created_at
) VALUES (
  gen_random_uuid(),
  '11111111-1111-1111-1111-111111111111',
  10000,
  'bonus',
  'Super user test account initialization with 10,000 credits',
  NOW()
);

-- Output success message
SELECT 'Super user test account created/updated successfully!' as message;
SELECT 'Email: test@virol.io' as email;
SELECT 'Password: Use your regular signup flow or reset password' as password_note;
SELECT 'Credits: 10,000' as credits;
