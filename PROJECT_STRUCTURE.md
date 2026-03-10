# VIROL Project Structure

## Overview

VIROL is now organized into a clear separation between marketing pages and the application, with subdomain-based routing.

## Directory Structure

```
src/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Marketing landing page (virol.io/)
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles (orange theme)
│   │
│   ├── login/                    # Authentication page
│   │   └── page.tsx              # Login/signup with orange theme
│   │
│   ├── features/                 # Marketing: Features page
│   │   └── page.tsx              # Revamped with MarketingLayout
│   │
│   ├── pricing/                  # Marketing: Pricing page
│   │   └── page.tsx              # Revamped with MarketingLayout
│   │
│   ├── contact/                  # Marketing: Contact page
│   │   └── page.tsx              # Revamped with MarketingLayout
│   │
│   ├── privacy/                  # Marketing: Privacy policy
│   │   └── page.tsx              # Revamped with MarketingLayout
│   │
│   ├── terms/                    # Marketing: Terms of service
│   │   └── page.tsx              # Revamped with MarketingLayout
│   │
│   └── app/                      # Application pages (app.virol.io/*)
│       ├── page.tsx              # Dashboard (app.virol.io/)
│       ├── layout.tsx            # App layout with sidebar
│       ├── accounts/             # Account management
│       ├── ads/                  # Ad management
│       ├── broll/                # B-roll generation
│       ├── calendar/             # Content calendar
│       ├── content/              # Content creation
│       ├── content-plan/         # Content planning
│       ├── create/               # Content creation flows
│       ├── design/               # Visual design
│       ├── editor/               # Video editor
│       ├── email/                # Email automation
│       ├── help/                 # Help center
│       ├── hunter/               # Lead hunter
│       ├── insights/             # Analytics
│       ├── integrations/         # Integrations
│       ├── media-library/        # Media assets
│       ├── preferences/          # User preferences
│       ├── refer/                # Referral program
│       ├── research/             # Market research
│       ├── saved/                # Saved items
│       ├── scheduler/            # Post scheduler
│       ├── seo/                  # SEO tools
│       ├── settings/             # App settings
│       ├── shorts/               # Shorts creation
│       ├── team/                 # Team management
│       ├── video-clipping/       # Video clipping
│       └── x-manager/            # X/Twitter manager
│
├── components/
│   ├── layout/                   # Layout components
│   │   ├── MarketingLayout.tsx   # Shared marketing layout
│   │   ├── MarketingHeader.tsx   # Marketing navigation
│   │   └── MarketingFooter.tsx   # Marketing footer
│   │
│   ├── ui/                       # UI components
│   │   ├── GlowButton.tsx        # Primary CTA button
│   │   ├── AnimatedBackground.tsx # Particle background
│   │   └── NeonCard.tsx          # Card component
│   │
│   ├── dashboard/                # Dashboard components
│   │   ├── ActivityFeed.tsx
│   │   ├── CreditBadge.tsx
│   │   ├── Header.tsx
│   │   ├── QuickActions.tsx
│   │   ├── Sidebar.tsx
│   │   └── StatCard.tsx
│   │
│   ├── landing/                  # Landing page sections
│   │   ├── AboutSection.tsx
│   │   ├── FAQSection.tsx
│   │   ├── Features.tsx
│   │   ├── Hero.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── LogoMarquee.tsx
│   │   ├── VideoShowcase.tsx
│   │   └── WaitlistForm.tsx
│   │
│   └── [other]/                  # Other component groups
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser Supabase client (FIXED)
│   │   └── server.ts             # Server Supabase client
│   │
│   ├── credits.ts                # Credit system
│   ├── email.ts                  # Email utilities
│   ├── openrouter.ts             # AI integration
│   └── polar.ts                  # Payment integration
│
├── middleware.ts                 # Subdomain & auth routing
└── types/                        # TypeScript types

```

## Key Files

### Routing & Subdomains

- **[`middleware.ts`](src/middleware.ts)** - Handles subdomain detection and authentication redirects
- **[`next.config.ts`](next.config.ts)** - Contains rewrite rules for subdomain routing

### Layout Components

- **[`MarketingLayout.tsx`](src/components/layout/MarketingLayout.tsx)** - Wrapper for all marketing pages
  - Provides consistent header, footer, and background
  - Orange/amber themed
  
- **[`MarketingHeader.tsx`](src/components/layout/MarketingHeader.tsx)** - Navigation for marketing pages
  - Logo, nav links, CTA buttons
  - Mobile responsive
  
- **[`MarketingFooter.tsx`](src/components/layout/MarketingFooter.tsx)** - Footer for marketing pages
  - Links, social icons, copyright

### Authentication

- **[`client.ts`](src/lib/supabase/client.ts)** - Browser Supabase client
  - **FIXED**: Removed localhost fallback that caused "failed to fetch" error
  - Added proper error handling
  
- **[`login/page.tsx`](src/app/login/page.tsx)** - Login/signup page
  - Revamped with orange/amber theme
  - Animated background effects
  - OAuth providers (Google, X)
  - Error handling

## Styling

### Theme Colors

The marketing site uses an **orange/amber** theme:

```css
/* Primary gradient */
from-orange-400 via-amber-400 to-orange-500

/* Background */
bg-[#050505]  /* Dark background */

/* Accents */
bg-orange-500/10       /* Subtle orange backgrounds */
border-orange-500/30   /* Orange borders */
text-orange-400        /* Orange text */
```

### Shared Classes

- **Cards**: `bg-white/5 border border-white/10 rounded-2xl hover:border-orange-500/30`
- **Buttons**: Use `<GlowButton>` component
- **Icons**: Gradient backgrounds with `from-orange-500/20 to-amber-500/20`

## Subdomain Routing

### Marketing Site (virol.io)
- Landing page: `/`
- Features: `/features`
- Pricing: `/pricing`
- Contact: `/contact`
- Privacy: `/privacy`
- Terms: `/terms`
- Login: `/login`

### Application (app.virol.io)
- Dashboard: `/` (rewritten from `/app`)
- All features: `/*` (rewritten from `/app/*`)

### Routing Logic

1. **Next.js Config Rewrites**: Handle subdomain → path mapping
2. **Middleware**: Handle authentication checks and redirects
3. **Redirects**: Send `/app/*` paths to `app.virol.io/*`

## Environment Variables

```env
# Required
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Optional
OPENROUTER_API_KEY=your-key
```

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Access at:
# - Marketing: http://localhost:3000
# - App: http://localhost:3000/app
```

## Adding New Marketing Pages

1. Create folder in `src/app/`
2. Use `MarketingLayout` wrapper:

```tsx
import { MarketingLayout } from '@/components/layout/MarketingLayout';

export default function MyPage() {
  return (
    <MarketingLayout>
      {/* Your content */}
    </MarketingLayout>
  );
}
```

## Adding New App Pages

1. Create folder in `src/app/app/`
2. Use app layout:

```tsx
export default function MyAppPage() {
  return (
    <div>
      {/* Your app content */}
    </div>
  );
}
```

The app layout (`src/app/app/layout.tsx`) automatically provides the sidebar and dashboard navigation.
