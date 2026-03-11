# Environment Variables Setup

## Required API Keys

To make all features work in production, you need to add the following environment variables to your VPS:

### Kie.ai (Video Generation)
```bash
KIE_AI_API_KEY=your_kie_ai_api_key_here
KIE_AI_WEBHOOK_SECRET=your_webhook_secret_for_kie_ai
```

### Eleven Labs (Text to Speech)
```bash
ELEVEN_LABS_API_KEY=your_eleven_labs_api_key_here
```

### OpenRouter (AI Models)
```bash
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

### Moonshot AI (Alternative AI)
```bash
MOONSHOT_API_KEY=your_moonshot_api_key_here
```

### Existing Variables (Should already be set)
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
POLAR_WEBHOOK_SECRET=your_polar_webhook_secret
NEXT_PUBLIC_APP_URL=https://virol.io
```

## Setting Up Environment Variables on VPS

1. SSH into your VPS:
```bash
ssh root@145.79.11.201
```

2. Create or edit the environment file:
```bash
cd /var/www/virolio
nano .env.local
```

3. Add all the required environment variables

4. Update PM2 to use the new environment:
```bash
pm2 restart virolio --update-env
pm2 save
```

## Creating Test User

Run the SQL script in your Supabase SQL Editor:

```sql
-- Run the contents of scripts/create-test-user.sql
```

**Test Account Details:**
- Email: `test@virol.io`
- Password: `TestPass123!`
- Credits: 10,000
- Plan: Professional

## API Integration Status

### ✅ Completed
- Green-themed homepage
- Green-themed dashboard at `/app`
- Collapsible sidebar with hover expansion
- My Projects page (`/app/projects`)
- Media Library page (`/app/media-library`)
- My Videos page (`/app/videos`)
- X Automation page (`/app/x-automation`)
- Thumbnail Express page (`/app/shorts/thumbnail`)
- Create Short page (`/app/shorts/create`)
- API integration code for Kie.ai
- API integration code for Eleven Labs
- Credits system fixes

### ⚠️ Requires API Keys
The following features need API keys to work in production:
- Video generation via Kie.ai
- Text-to-speech via Eleven Labs
- AI content generation via OpenRouter/Moonshot

### 🔧 Polar.sh Payments
The Polar.sh integration is set up but needs:
1. `POLAR_WEBHOOK_SECRET` environment variable
2. Webhook endpoint configured in Polar.sh dashboard pointing to:
   `https://virol.io/api/webhooks/polar`

## Testing

1. Visit https://virol.io to see the new green homepage
2. Visit https://app.virol.io to see the dashboard
3. Log in with test credentials to verify the sidebar and features
4. Check that credits display properly in the header

## Files Created/Modified

- `src/app/page.tsx` - New green-themed homepage
- `src/app/globals.css` - Updated color scheme
- `src/app/layout.tsx` - Added Google Fonts
- `src/app/app/page.tsx` - Green-themed dashboard
- `src/components/dashboard/Sidebar.tsx` - Collapsible sidebar
- `src/app/app/projects/page.tsx` - New My Projects page
- `src/app/app/videos/page.tsx` - New My Videos page
- `src/app/app/x-automation/page.tsx` - X Automation page
- `src/lib/kieai.ts` - Kie.ai integration
- `src/lib/elevenlabs.ts` - Eleven Labs integration
- `src/lib/credits.ts` - Credits system
- `scripts/create-test-user.sql` - Test user creation script
