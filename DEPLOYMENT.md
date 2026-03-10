# VIROL Deployment & Subdomain Configuration

## Project Structure

The application is now separated into two distinct areas:

### 1. Marketing Site (virol.io)
Located at the root domain, handles:
- Landing page (`/`)
- Features page (`/features`)
- Pricing page (`/pricing`)
- Contact page (`/contact`)
- Privacy policy (`/privacy`)
- Terms of service (`/terms`)
- Login page (`/login`)

### 2. Application (app.virol.io)
Located at the `app` subdomain, handles:
- Dashboard (`/` on app subdomain → `/app/page.tsx`)
- All app features (`/accounts`, `/content`, `/video-clipping`, etc.)
- User settings and preferences

## Subdomain Configuration

### DNS Setup

Configure your DNS provider with the following records:

```
# Root domain
A     virol.io          → YOUR_SERVER_IP

# App subdomain
CNAME app.virol.io      → virol.io
```

### Environment Variables

Ensure these are set in your `.env.local`:

```env
# Supabase (Required for Auth, Database, Storage)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Optional: For local development subdomain testing
NEXT_PUBLIC_APP_URL=https://app.virol.io
NEXT_PUBLIC_MARKETING_URL=https://virol.io
```

### Middleware Behavior

The [`middleware.ts`](src/middleware.ts) handles subdomain routing:

1. **App Subdomain Detection**: Checks if the hostname starts with `app.`
2. **Authentication Protection**: Redirects unauthenticated users from app pages to login
3. **Authenticated Redirects**: Sends logged-in users accessing `/login` to the app
4. **Path Rewriting**: Rewrites paths for the app subdomain to the correct files

### Local Development

To test subdomains locally:

1. Edit your hosts file (`/etc/hosts` on Unix, `C:\Windows\System32\drivers\etc\hosts` on Windows):
```
127.0.0.1  virol.io
127.0.0.1  app.virol.io
```

2. Run the development server:
```bash
npm run dev
```

3. Access the app at:
- Marketing site: http://virol.io:3000
- App: http://app.virol.io:3000

### Production Deployment

#### Vercel

1. Add both domains in your Vercel project settings:
   - `virol.io` (primary)
   - `app.virol.io` (redirect to `virol.io` or as alias)

2. Configure the rewrite rules in `vercel.json` if needed:
```json
{
  "rewrites": [
    {
      "source": "/:path*",
      "has": [
        {
          "type": "host",
          "value": "app.virol.io"
        }
      ],
      "destination": "/app/:path*"
    }
  ]
}
```

#### Custom Server / VPS

1. Configure your reverse proxy (Nginx example):
```nginx
# Marketing site
server {
    listen 80;
    server_name virol.io;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name virol.io;
    
    # SSL configuration...
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# App subdomain
server {
    listen 80;
    server_name app.virol.io;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name app.virol.io;
    
    # SSL configuration...
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Shared Components

### Marketing Layout

Use `MarketingLayout` from [`@/components/layout/MarketingLayout`](src/components/layout/MarketingLayout.tsx) for all marketing pages. It provides:
- Consistent header with navigation
- Animated background effects
- Footer
- Orange/amber theme styling

Example:
```tsx
import { MarketingLayout } from '@/components/layout/MarketingLayout';

export default function MyPage() {
  return (
    <MarketingLayout>
      {/* Your page content */}
    </MarketingLayout>
  );
}
```

### UI Components

- [`GlowButton`](src/components/ui/GlowButton.tsx) - Primary CTA buttons with orange glow effect
- [`AnimatedBackground`](src/components/ui/AnimatedBackground.tsx) - Canvas-based particle animation

## File Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page (marketing)
│   ├── layout.tsx            # Root layout
│   ├── login/
│   │   └── page.tsx          # Login/signup page (orange theme)
│   ├── features/
│   │   └── page.tsx          # Features page
│   ├── pricing/
│   │   └── page.tsx          # Pricing page
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   ├── privacy/
│   │   └── page.tsx          # Privacy policy
│   ├── terms/
│   │   └── page.tsx          # Terms of service
│   └── app/                  # Application pages (app subdomain)
│       ├── page.tsx          # Dashboard
│       ├── layout.tsx        # App layout with sidebar
│       └── */page.tsx        # Feature pages
├── components/
│   ├── layout/
│   │   ├── MarketingLayout.tsx   # Shared marketing layout
│   │   ├── MarketingHeader.tsx   # Marketing navigation
│   │   └── MarketingFooter.tsx   # Marketing footer
│   └── ui/
│       ├── GlowButton.tsx        # Button component
│       └── AnimatedBackground.tsx # Background animation
├── lib/
│   └── supabase/
│       ├── client.ts         # Browser Supabase client (FIXED)
│       └── server.ts         # Server Supabase client
└── middleware.ts             # Subdomain routing logic
```

## Authentication Flow

1. User visits `/login` on marketing site
2. After successful login, middleware redirects to `app.virol.io/`
3. App subdomain serves `/app/page.tsx` (dashboard)
4. All app routes are protected by middleware auth checks
5. Session is maintained via Supabase Auth cookies

## Troubleshooting

### "Failed to fetch" error on login
This was caused by the Supabase client falling back to localhost. Fixed by:
- Removing localhost fallback in [`src/lib/supabase/client.ts`](src/lib/supabase/client.ts)
- Adding proper error handling
- Checking for missing env vars

### Subdomain not working
1. Verify DNS records are propagated (`dig app.virol.io`)
2. Check that both domains are configured in your hosting platform
3. Ensure `Host` header is passed through your reverse proxy
4. Check middleware logs for subdomain detection

### Auth redirects not working
1. Verify Supabase Auth is configured correctly
2. Check that cookies are being set with correct domain
3. Ensure middleware is processing the auth check before routing
