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

# Install Nginx if not present
if ! command -v nginx &> /dev/null; then
  apt-get update
  apt-get install -y nginx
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

# Create production env file
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=https://razniupjiowupybcjvlu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhem5pdXBqaW93dXB5YmNqdmx1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE4NTY1MTksImV4cCI6MjA4NzQzMjUxOX0.pJpQNDKr5E4HlgrkpF7H0LrYMoqOh0r3WR_hkM4Oz6A
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhem5pdXBqaW93dXB5YmNqdmx1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MTg1NjUxOSwiZXhwIjoyMDg3NDMyNTE5fQ.jXjhzrFdGM6NmuxqvOfbrNGvy20a-wrjotw1JSwkWns
OPENROUTER_API_KEY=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
EOF

# Install dependencies and build
npm install
npm run build

# Setup PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup systemd

# Setup Nginx for main domain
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

# Enable site
rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/virol.io /etc/nginx/sites-enabled/virol.io

# Test and reload Nginx
nginx -t && systemctl reload nginx

# Ensure Nginx starts on boot
systemctl enable nginx

REMOTE_SCRIPT

echo "✅ Deployment complete!"
echo ""
echo "🌐 Your application is now available at:"
echo "   - Marketing site: http://virol.io"
echo "   - App: http://app.virol.io"
echo ""
echo "📋 Next steps:"
echo "   1. Set up SSL certificates with: certbot --nginx -d virol.io -d app.virol.io"
echo "   2. Update your DNS to point both domains to $VPS_IP"
echo "   3. Test the authentication flow"
