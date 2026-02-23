# NEXUS AI - Complete Setup Guide

## 🚀 Quick Start

### 1. Supabase Setup (Required for Waitlist)

#### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Name it "nexus-ai"
4. Choose region closest to your users
5. Save your **Project URL** and **Anon Key**

#### Step 2: Set Environment Variables
Create `.env.local` file:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenRouter (for AI features)
OPENROUTER_API_KEY=your_openrouter_key
```

#### Step 3: Run Database Migration
In Supabase Dashboard → SQL Editor, run:
```sql
-- Create waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  passcode TEXT UNIQUE,
  company TEXT,
  role TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts
CREATE POLICY "Allow anonymous insert" ON waitlist
  FOR INSERT WITH CHECK (true);

-- Allow anonymous select for passcode verification
CREATE POLICY "Allow passcode lookup" ON waitlist
  FOR SELECT USING (true);
```

---

## 🔧 Feature Integration Requirements

### Core Features

| Feature | Supabase Tables | External APIs | OAuth Required |
|---------|----------------|---------------|----------------|
| **Waitlist/Auth** | `waitlist`, `users` | - | Google, Twitter/X |
| **Content Creator** | `content`, `templates` | OpenRouter (GPT-4) | - |
| **Video Clipping** | `videos`, `clips` | OpenRouter | - |
| **B-Roll Generator** | `videos`, `broll` | OpenRouter + RunwayML | - |
| **Video Editor** | `projects`, `assets` | - | - |
| **X/Twitter Manager** | `posts`, `analytics` | Twitter API v2 | Twitter OAuth |
| **AI Content** | `articles`, `prompts` | OpenRouter | - |
| **SEO Optimizer** | `keywords`, `analysis` | OpenRouter + SerpAPI | - |
| **Social Scheduler** | `scheduled_posts` | Buffer/Social APIs | Multiple OAuth |
| **Ad Campaign Manager** | `campaigns`, `ads` | Meta/Google Ads API | OAuth |
| **Market Research** | `research`, `competitors` | OpenRouter + Perplexity | - |
| **Visual Design** | `designs`, `assets` | OpenRouter + DALL-E | - |
| **Email Automation** | `campaigns`, `subscribers` | SendGrid/Mailgun | API Key |
| **Media Library** | `media`, `folders` | Supabase Storage | - |

---

## 🔐 OAuth Setup

### Google OAuth (for Login)
1. [Google Cloud Console](https://console.cloud.google.com)
2. Create project → APIs & Services → Credentials
3. Create OAuth 2.0 Client ID
4. Add redirect URI: `http://localhost:3001/auth/callback`
5. Copy Client ID and Secret to Supabase Auth settings

### Twitter/X OAuth (for X Manager)
1. [Twitter Developer Portal](https://developer.twitter.com)
2. Create App → User authentication settings
3. Enable OAuth 2.0
4. Callback URL: `http://localhost:3001/api/auth/callback/twitter`
5. Scopes needed: `tweet.read`, `tweet.write`, `users.read`
6. Add keys to environment:
```env
TWITTER_CLIENT_ID=your_twitter_client_id
TWITTER_CLIENT_SECRET=your_twitter_client_secret
```

### Other OAuth Providers
Same pattern applies for:
- **LinkedIn** (for social posting)
- **Meta/Facebook** (for ads and Instagram)
- **TikTok** (for video posting)

---

## 🤖 AI API Setup

### OpenRouter (Required for AI Content)
1. Sign up at [openrouter.ai](https://openrouter.ai)
2. Get API key
3. Add to `.env.local`:
```env
OPENROUTER_API_KEY=sk-or-v1-...
```

### Optional AI Services
```env
# For image generation
OPENAI_API_KEY=sk-...

# For advanced research
PERPLEXITY_API_KEY=pplx-...

# For video generation
RUNWAYML_API_KEY=key_...

# For SEO data
SERPAPI_KEY=...
```

---

## 📊 Supabase Tables Required

### Core Tables
```sql
-- Users (extends auth.users)
CREATE TABLE users (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  company TEXT,
  role TEXT,
  passcode TEXT,
  is_beta_user BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Content
CREATE TABLE content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  title TEXT,
  type TEXT, -- 'blog', 'social', 'email', 'ad'
  content TEXT,
  status TEXT DEFAULT 'draft',
  ai_model TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Media Library
CREATE TABLE media (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  filename TEXT,
  url TEXT,
  type TEXT, -- 'image', 'video', 'audio'
  folder TEXT DEFAULT 'root',
  size_bytes INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Social Posts
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  platform TEXT, -- 'twitter', 'linkedin', 'instagram'
  content TEXT,
  media_urls TEXT[],
  status TEXT DEFAULT 'draft', -- 'draft', 'scheduled', 'published'
  scheduled_at TIMESTAMP,
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Video Projects
CREATE TABLE video_projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  title TEXT,
  source_url TEXT,
  clips JSONB,
  broll JSONB,
  status TEXT DEFAULT 'processing',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Analytics
CREATE TABLE analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  metric_type TEXT,
  platform TEXT,
  value INTEGER,
  recorded_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🚀 Deployment Checklist

### Before Launch
- [ ] Supabase project created
- [ ] Database migrations run
- [ ] Environment variables set
- [ ] OAuth apps configured
- [ ] API keys added
- [ ] Storage buckets created (for media)
- [ ] RLS policies tested
- [ ] Build passes (`npm run build`)

### Storage Buckets (Supabase)
Go to Storage → New bucket:
- `media` (public: false)
- `avatars` (public: true)
- `videos` (public: false)

---

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Test build locally
npm start
```

---

## 📝 Waitlist Flow Explained

1. **User enters email** → Landing page form
2. **API generates passcode** → Format: `BETA-XXXXXX`
3. **Email stored in Supabase** → `waitlist` table
4. **User gets passcode** → Displayed on screen
5. **User clicks "Enter Beta Arena"** → Goes to `/login?code=XXX`
6. **Login page validates passcode** → Checks against `waitlist` table
7. **User completes OAuth** → Google/Twitter login
8. **Account created** → Auto-promoted from waitlist to user

---

## 🎨 Customization

### Colors
Edit `src/app/globals.css` CSS variables:
```css
:root {
  --orange-primary: #f97316;
  --amber-secondary: #fbbf24;
  /* ... */
}
```

### Logos
Add logo images to `/public/logos/` folder (120x40px PNG recommended)

### Copy
Edit text directly in component files:
- Landing page: `src/app/page.tsx`
- Waitlist form: `src/components/landing/WaitlistForm.tsx`
- FAQ: `src/components/landing/FAQSection.tsx`

---

## 💰 Pricing Setup (for later)

When ready to add payments, integrate:
- **Stripe** for subscriptions
- **LemonSqueezy** for simpler setup
- **Paddle** for global tax handling

Add to Supabase:
```sql
CREATE TABLE subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  plan TEXT, -- 'starter', 'pro', 'enterprise'
  status TEXT,
  current_period_end TIMESTAMP
);
```

---

## 🆘 Troubleshooting

### "Failed to join waitlist" error
- Check Supabase URL and keys in `.env.local`
- Verify `waitlist` table exists
- Check RLS policies allow inserts

### OAuth not working
- Verify redirect URIs match exactly
- Check OAuth apps are in "Production" mode
- Ensure scopes are correct

### AI not generating content
- Verify OpenRouter API key
- Check API key has credits
- Review OpenRouter dashboard for errors

---

## 📞 Support

- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)
- **OpenRouter Docs**: [openrouter.ai/docs](https://openrouter.ai/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)

---

**Ready to launch?** Run `npm run build` and deploy to Vercel!
