-- ==========================================
-- VIROL Database Setup Script
-- Run this in your Supabase SQL Editor
-- ==========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- Users Table (extends auth.users)
-- ==========================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  credits INTEGER DEFAULT 0,
  monthly_credits INTEGER DEFAULT 0,
  subscription_tier TEXT,
  subscription_status TEXT DEFAULT 'inactive',
  subscription_id TEXT,
  is_super_user BOOLEAN DEFAULT FALSE,
  low_credit_alert_sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on users
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policy for users to read own data
CREATE POLICY "Users can read own data" ON users
  FOR SELECT USING (auth.uid() = id);

-- Create policy for users to update own data
CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- ==========================================
-- Credit Transactions Table
-- ==========================================
CREATE TABLE IF NOT EXISTS credit_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  feature TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE credit_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own transactions" ON credit_transactions
  FOR SELECT USING (auth.uid() = user_id);

-- ==========================================
-- Video Jobs Table
-- ==========================================
CREATE TABLE IF NOT EXISTS video_jobs (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  prompt TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  model TEXT DEFAULT 'nano-banana',
  script JSONB,
  url TEXT,
  thumbnail_url TEXT,
  credits_used INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE video_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own video jobs" ON video_jobs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own video jobs" ON video_jobs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own video jobs" ON video_jobs
  FOR UPDATE USING (auth.uid() = user_id);

-- ==========================================
-- Generated Posts Table (for X/Twitter)
-- ==========================================
CREATE TABLE IF NOT EXISTS generated_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  platform TEXT DEFAULT 'x',
  content TEXT NOT NULL,
  hashtags TEXT[],
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE generated_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own posts" ON generated_posts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own posts" ON generated_posts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ==========================================
-- Media Library Table
-- ==========================================
CREATE TABLE IF NOT EXISTS media_library (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- 'image', 'video', 'audio'
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  title TEXT,
  description TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE media_library ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own media" ON media_library
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own media" ON media_library
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own media" ON media_library
  FOR DELETE USING (auth.uid() = user_id);

-- ==========================================
-- Subscriptions Table
-- ==========================================
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  tier TEXT NOT NULL,
  status TEXT DEFAULT 'active',
  monthly_credits INTEGER,
  polar_subscription_id TEXT,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ended_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own subscriptions" ON subscriptions
  FOR SELECT USING (auth.uid() = user_id);

-- ==========================================
-- Create Indexes for Performance
-- ==========================================
CREATE INDEX IF NOT EXISTS idx_credit_transactions_user_id ON credit_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_created_at ON credit_transactions(created_at);
CREATE INDEX IF NOT EXISTS idx_video_jobs_user_id ON video_jobs(user_id);
CREATE INDEX IF NOT EXISTS idx_video_jobs_status ON video_jobs(status);
CREATE INDEX IF NOT EXISTS idx_generated_posts_user_id ON generated_posts(user_id);
CREATE INDEX IF NOT EXISTS idx_media_library_user_id ON media_library(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON subscriptions(user_id);

-- ==========================================
-- Create Updated At Trigger Function
-- ==========================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to users table
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to video_jobs table
DROP TRIGGER IF EXISTS update_video_jobs_updated_at ON video_jobs;
CREATE TRIGGER update_video_jobs_updated_at
  BEFORE UPDATE ON video_jobs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ==========================================
-- Create Super User Test Account
-- ==========================================

-- Note: This requires the auth user to exist first
-- You can create the auth user via Supabase Dashboard or API
-- Then run this to set up the super user profile:

-- Insert or update super user (replace UUID with actual auth user ID)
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
  '00000000-0000-0000-0000-000000000001', -- Replace with actual auth user UUID
  'superuser@virol.test',
  100000,  -- 100K top-up credits
  50000,   -- 50K monthly credits
  'agency', -- Highest tier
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

-- Add initial credit transaction for super user
INSERT INTO credit_transactions (
  user_id,
  amount,
  feature,
  metadata,
  created_at
)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  100000,
  'Super User Setup',
  '{"type": "initial_grant", "reason": "super_user_account"}'::jsonb,
  NOW()
)
ON CONFLICT DO NOTHING;

-- ==========================================
-- Create Regular Test User
-- ==========================================
INSERT INTO users (
  id,
  email,
  credits,
  monthly_credits,
  subscription_tier,
  subscription_status,
  created_at,
  updated_at
)
VALUES (
  '00000000-0000-0000-0000-000000000002', -- Replace with actual auth user UUID
  'testuser@virol.test',
  5000,   -- 5K top-up credits
  1000,   -- 1K monthly credits
  'starter',
  'active',
  NOW(),
  NOW()
)
ON CONFLICT (id) DO UPDATE SET
  credits = EXCLUDED.credits,
  monthly_credits = EXCLUDED.monthly_credits,
  subscription_tier = EXCLUDED.subscription_tier,
  subscription_status = EXCLUDED.subscription_status,
  updated_at = NOW();

-- Add initial credit transaction for test user
INSERT INTO credit_transactions (
  user_id,
  amount,
  feature,
  metadata,
  created_at
)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  5000,
  'Test User Setup',
  '{"type": "initial_grant", "reason": "test_user_account"}'::jsonb,
  NOW()
)
ON CONFLICT DO NOTHING;

-- ==========================================
-- Verify Setup
-- ==========================================
SELECT 'Tables created successfully' as status;
