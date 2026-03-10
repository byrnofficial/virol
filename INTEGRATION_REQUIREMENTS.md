# VIROL Integration Requirements

Complete audit of all features and their integration needs.

## ✅ Working (No External API Required)

### Authentication & User Management
- **Email/Password Auth** → Supabase Auth (✅ Working)
- **Google OAuth** → Supabase Auth + Google Cloud Console setup
- **Twitter/X OAuth** → Supabase Auth + Twitter Developer Portal
- **User Profiles** → Supabase Database
- **Credit System** → Supabase Database + Triggers

### Core UI Components
- **Dashboard Stats** → Mock data (needs real data connection)
- **Navigation & Sidebar** → Static (✅ Working)
- **Credit Display** → Supabase API

---

## 🔧 Needs Integration

### 1. AI Video Generation (`/app/create/short`, `/app/shorts/generate`)
**Current Status:** Mock/Demo mode

**Required Integrations:**
- **Runway ML API** - For AI video generation
  - URL: https://runwayml.com/api
  - Cost: ~$0.10-0.50 per video
  - Features: Text-to-video, image-to-video

- **OR Replicate API** - Alternative video generation
  - URL: https://replicate.com/
  - Models: zeroscope, stable-video-diffusion

- **OR Fal.ai** - Fast video generation
  - URL: https://fal.ai/

**Implementation:**
```typescript
// src/lib/video-generation.ts
export async function generateVideo(prompt: string, style: string) {
  // Call Runway/Replicate API
  // Deduct credits
  // Store result in Supabase storage
}
```

---

### 2. Thumbnail Maker (`/app/shorts/thumbnail`)
**Current Status:** Mock generation

**Required Integrations:**
- **OpenAI DALL-E 3** or **Midjourney API** - For thumbnail generation
  - Cost: ~$0.04-0.08 per image
  
- **OR Replicate (Stable Diffusion)** - Cheaper alternative
  - Cost: ~$0.01-0.02 per image

- **Remove.bg API** - For background removal
  - URL: https://www.remove.bg/api
  - Cost: Free tier: 50 images/month

**Implementation:**
```typescript
// src/lib/thumbnail-generator.ts
export async function generateThumbnail(title: string, style: string) {
  // Call image generation API
  // Apply templates/overlays
  // Return image URL
}
```

---

### 3. Title & SEO Generator (`/app/shorts/seo`)
**Current Status:** Mock data

**Required Integrations:**
- **OpenAI GPT-4o-mini** via OpenRouter (Already configured)
  - Cost: ~$0.00015 per 1K tokens
  - Model: `openai/gpt-4o-mini`

**Implementation:**
```typescript
// Already partially implemented in src/lib/openrouter.ts
// Need to connect to actual API endpoint
```

---

### 4. Script Writer (`/app/shorts/script`)
**Current Status:** Mock data

**Required Integrations:**
- **OpenAI GPT-4o-mini** via OpenRouter
- **Claude 3 Haiku** via OpenRouter (alternative)

---

### 5. Video Clipping (`/app/video-clipping`)
**Current Status:** File upload UI only

**Required Integrations:**
- **FFmpeg WASM** - Client-side video processing
  - For basic trimming/clipping
  
- **Mux** - Video processing API
  - URL: https://mux.com/
  - Cost: $0.04/min for encoding
  
- **Cloudflare Stream** - Alternative
  - URL: https://stream.cloudflare.com/

- **Opus Clip API** - AI clipping (if available)

**Implementation:**
```typescript
// Upload video to storage
// Process with FFmpeg or send to Mux
// Return clipped segments
```

---

### 6. B-Roll Generator (`/app/broll`)
**Current Status:** Mock data

**Required Integrations:**
- **Pexels API** - Stock video
  - URL: https://www.pexels.com/api/
  - Free tier: 200 requests/hour

- **Pixabay API** - Stock video/images
  - URL: https://pixabay.com/api/docs/
  - Free tier

- **Storyblocks API** - Premium stock
  - URL: https://www.storyblocks.com/api/

**Implementation:**
```typescript
// Search stock APIs by keywords
// Return matching video clips
```

---

### 7. X Manager (`/app/x-manager`)
**Current Status:** UI mockup

**Required Integrations:**
- **Twitter/X API v2** - Post tweets, threads
  - URL: https://developer.twitter.com/en/docs/twitter-api
  - Cost: Free tier: 1,500 tweets/month read, 500 posts/month write
  - Need: Elevated access for posting

- **Typefully API** - Twitter scheduling (alternative)
  - URL: https://typefully.com/

**Implementation:**
```typescript
// OAuth with Twitter
// Store tokens in Supabase
// Post/schedule tweets via API
```

---

### 8. Social Media Scheduler (`/app/scheduler`)
**Current Status:** UI mockup

**Required Integrations:**
- **Twitter/X API** - For X posts
- **Instagram Basic Display API** - For Instagram posts
  - URL: https://developers.facebook.com/docs/instagram-basic-display-api/
  - Limited to basic features

- **Instagram Graph API** - For business accounts
  - URL: https://developers.facebook.com/docs/instagram-api/
  - Requires Facebook Developer app

- **LinkedIn API** - For LinkedIn posts
  - URL: https://learn.microsoft.com/en-us/linkedin/

- **Buffer API** - Multi-platform scheduling (easier)
  - URL: https://buffer.com/developers

---

### 9. Content Creator (`/app/content`)
**Current Status:** Mock generation

**Required Integrations:**
- **OpenAI GPT-4o-mini** via OpenRouter (Already configured)
- **Jasper.ai API** - If available

---

### 10. SEO Optimizer (`/app/seo`)
**Current Status:** Mock data

**Required Integrations:**
- **Ahrefs API** - Keyword data
  - URL: https://ahrefs.com/api
  - Cost: Starting at $99/month

- **SEMrush API** - Keyword research
  - URL: https://www.semrush.com/api/
  
- **Google Search Console API** - For your own sites
  - Free

- **PageSpeed Insights API** - Performance scoring
  - Free

---

### 11. Ad Campaign Manager (`/app/ads`)
**Current Status:** Mock data

**Required Integrations:**
- **Meta Marketing API** - Facebook/Instagram ads
  - URL: https://developers.facebook.com/docs/marketing-apis/

- **Google Ads API** - Google ads
  - URL: https://developers.google.com/google-ads/api/

- **TikTok Ads API** - TikTok ads
  - URL: https://ads.tiktok.com/marketing_api/

---

### 12. Market Research (`/app/research`)
**Current Status:** Mock data

**Required Integrations:**
- **SerpAPI** - Google search results
  - URL: https://serpapi.com/
  - Cost: $50/month for 5,000 searches

- **Perplexity API** - AI research
  - URL: https://www.perplexity.ai/hub/integrations/api
  - Cost: $5/month for 1,000 requests

- **SimilarWeb API** - Website analytics
  - URL: https://www.similarweb.com/corp/developer/

---

### 13. Visual Design (`/app/design`)
**Current Status:** Mock UI

**Required Integrations:**
- **Canva API** - Design creation
  - URL: https://www.canva.com/developers/
  
- **Remove.bg API** - Background removal
- **Cloudinary** - Image transformations
  - URL: https://cloudinary.com/

---

### 14. Email Automation (`/app/email`)
**Current Status:** Mock UI

**Required Integrations:**
- **Resend** - Email sending (simplest)
  - URL: https://resend.com/
  - Free tier: 3,000 emails/month

- **SendGrid** - Email campaigns
  - URL: https://sendgrid.com/
  
- **Mailchimp API** - Email marketing
  - URL: https://mailchimp.com/developer/

- **Postmark** - Transactional emails
  - URL: https://postmarkapp.com/

---

### 15. Analytics Dashboard (`/app/insights`)
**Current Status:** Mock data

**Required Integrations:**
- **Google Analytics 4 API** - Website analytics
- **Plausible API** - Privacy-focused analytics
- **Mixpanel** - Product analytics

---

### 16. Hunter (`/app/hunter`)
**Current Status:** Mock data

**Required Integrations:**
- **Hunter.io API** - Email finding
  - URL: https://hunter.io/api
  - Free: 25 searches/month

- **Apollo.io API** - Lead generation
  - URL: https://www.apollo.io/

- **Clearbit API** - Company data
  - URL: https://clearbit.com/

---

### 17. Waitlist Audio Teaser (`/api/generate-teaser`)
**Current Status:** Backend route exists

**Required Integrations:**
- **OpenRouter TTS** - Text-to-speech
  - Model: `openai/tts-1` or `openai/tts-1-hd`
  - Cost: ~$0.015 per 1K characters

**Status:** ⚠️ API route exists but needs testing

---

## 🔌 Immediate Integration Priority

### Phase 1 (Launch MVP)
1. **OpenRouter AI (GPT-4o-mini)** - For content, scripts, SEO
2. **Supabase Storage** - For file uploads
3. **Twitter/X API** - For basic posting

### Phase 2 (Growth)
4. **Runway ML or Replicate** - Video generation
5. **Pexels/Pixabay** - Stock footage
6. **Resend** - Email sending

### Phase 3 (Scale)
7. **Mux** - Video processing
8. **Ahrefs/SEMrush** - SEO data
9. **Meta/Google Ads API** - Ad management

---

## 💰 Estimated Monthly Costs (Usage-Based)

| Service | Estimated Cost |
|---------|---------------|
| OpenRouter (AI) | $50-200 |
| Runway ML (Video) | $100-500 |
| Twitter/X API | Free tier |
| Pexels API | Free |
| Resend (Email) | $0-20 |
| Mux (Video) | $50-200 |
| **Total** | **$200-920** |

---

## 📋 Environment Variables Needed

```bash
# Already Set
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENROUTER_API_KEY=
POLAR_ACCESS_TOKEN=
POLAR_WEBHOOK_SECRET=

# Needed for Integrations
RUNWAY_API_KEY=
REPLICATE_API_TOKEN=
TWITTER_CLIENT_ID=
TWITTER_CLIENT_SECRET=
TWITTER_BEARER_TOKEN=
PEXELS_API_KEY=
RESEND_API_KEY=
MUX_TOKEN_ID=
MUX_TOKEN_SECRET=
AHREFS_API_KEY=
FACEBOOK_APP_ID=
FACEBOOK_APP_SECRET=
LINKEDIN_CLIENT_ID=
LINKEDIN_CLIENT_SECRET=