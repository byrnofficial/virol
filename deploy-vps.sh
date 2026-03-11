#!/bin/bash

# Deploy script for Virol.io to VPS
# Usage: ./deploy-vps.sh

VPS_IP="145.79.11.201"
VPS_USER="root"
DOMAIN="virol.io"
APP_DOMAIN="app.virol.io"
DEPLOY_DIR="/var/www/virol.io"

echo "🚀 Starting deployment to $VPS_IP..."

# Create deployment directory and install dependencies on server
ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_IP << 'REMOTE_SCRIPT'
# Install Node.js 20.x if not present
if ! command -v node &> /dev/null || [ "$(node -v | cut -d'v' -f2 | cut -d'.' -f1)" != "20" ]; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi

# Install PM2 globally
if ! command -v pm2 &> /dev/null; then
  npm install -g pm2
fi

# Create directories
mkdir -p /var/www/virol.io
mkdir -p /var/log/virolio
chown -R www-data:www-data /var/www/virol.io
chown -R www-data:www-data /var/log/virolio

# Stop any existing PM2 process
pm2 stop virolio 2>/dev/null || true
pm2 delete virolio 2>/dev/null || true

REMOTE_SCRIPT

echo "📦 Copying files to server..."

# Create tarball of project (excluding node_modules, .git, etc.)
tar -czf /tmp/virolio-deploy.tar.gz \
  --exclude='node_modules' \
  --exclude='.git' \
  --exclude='.next' \
  --exclude='*.log' \
  --exclude='.env.local' \
  -C /home/king/id8 .

# Copy tarball to server
scp -o StrictHostKeyChecking=no /tmp/virolio-deploy.tar.gz $VPS_USER@$VPS_IP:/tmp/

# Extract and setup on server
ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_IP << 'REMOTE_SCRIPT'
cd /var/www/virol.io
rm -rf *
tar -xzf /tmp/virolio-deploy.tar.gz

# Create production env file with all API keys
cat > .env.local << 'EOF'
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://razniupjiowupybcjvlu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhem5pdXBqaW93dXB5YmNqdmx1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE4NTY1MTksImV4cCI6MjA4NzQzMjUxOX0.pJpQNDKr5E4HlgrkpF7H0LrYMoqOh0r3WR_hkM4Oz6A
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhem5pdXBqaW93dXB5YmNqdmx1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MTg1NjUxOSwiZXhwIjoyMDg3NDMyNTE5fQ.jXjhzrFdGM6NmuxqvOfbrNGvy20a-wrjotw1JSwkWns

# OpenRouter API
OPENROUTER_API_KEY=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

# Moonshot AI API
MOONSHOT_API_KEY=sk-erT8KDobj1IaYEWBU5YcJ5mwNOLSnPPTso3CF29bvV0CmXnL

# Kie.ai API (Video Generation)
KIE_AI_API_KEY=024ca411c1f31c8979d67b6e245c80e4
KIE_AI_WEBHOOK_SECRET=whsec_kie_ai_webhook_secret_2025

# Eleven Labs API (Text to Speech)
ELEVEN_LABS_API_KEY=sk_a470b685ff000d4ee38333e3361ef5dfa2c3af82b5ccac94

# Polar.sh Configuration
POLAR_WEBHOOK_SECRET=polar_whs_vkkbPLURMXFB2ZbiyJr59LEqO25HTaxe0mnrz0VJ8mU
POLAR_ACCESS_TOKEN=polar_oat_uUYRHCZcYif0DFGVCQ2TwxMQ59qFAGAYTsIHP2GVqt0

# Polar Product IDs
POLAR_STARTER_PRODUCT_ID=274776b7-3d3c-4cb1-81ba-a933255e744c
POLAR_PROFESSIONAL_PRODUCT_ID=8efd36ca-98ea-48b4-9d11-068abf11d3ef
POLAR_AGENCY_PRODUCT_ID=ebe437e9-a58d-409a-848a-97ccbb091745
POLAR_CREDITS_100_PRODUCT_ID=6c5d469f-c435-4c4f-bc44-5ac83f477963
POLAR_CREDITS_300_PRODUCT_ID=10724eff-06df-4185-902b-d40dc0e4100f
POLAR_CREDITS_1000_PRODUCT_ID=d405477d-9c2e-4213-8193-76f79faa4507

# App URL
NEXT_PUBLIC_APP_URL=https://app.virol.io
EOF

# Install dependencies and build
npm install
npm run build

# Setup PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup systemd

# Ensure Nginx is configured (don't overwrite existing SSL configs)
if [ ! -f /etc/nginx/sites-enabled/virol.io ]; then
  cat > /etc/nginx/sites-available/virol.io << 'EOF'
server {
    listen 80;
    server_name virol.io www.virol.io;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}

server {
    listen 80;
    server_name app.virol.io;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF
  ln -sf /etc/nginx/sites-available/virol.io /etc/nginx/sites-enabled/virol.io
  nginx -t && systemctl reload nginx
fi

REMOTE_SCRIPT

echo "✅ Deployment complete!"
echo ""
echo "🌐 Your application is now available at:"
echo "   - Marketing site: https://virol.io"
echo "   - App: https://app.virol.io"
echo ""
echo "📋 Deployment Summary:"
echo "   - Updated with new green theme"
echo "   - API integrations: Moonshot, Kie.ai, Eleven Labs"
echo "   - Polar.sh configured with product IDs"
echo "   - Admin panel available at /app/admin"
