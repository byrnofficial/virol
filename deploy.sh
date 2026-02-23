#!/bin/bash

# VIROL Deployment Script
# Run this on the VPS to deploy the application

set -e

echo "🚀 Starting VIROL deployment..."

# Update system
echo "📦 Updating system packages..."
apt-get update
apt-get install -y git curl nginx certbot python3-certbot-nginx

# Install Node.js 20
echo "📦 Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Install PM2
echo "📦 Installing PM2..."
npm install -g pm2

# Clone repository
echo "📥 Cloning repository..."
cd /var/www
if [ -d "virol" ]; then
    cd virol
    git pull origin main
else
    git clone https://github.com/KingShibaCZY/virol.git virol
    cd virol
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the application
echo "🔨 Building application..."
npm run build

# Create environment file
echo "📝 Setting up environment..."
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=https://razniupjiowupybcjvlu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhem5pdXBqaW93dXB5YmNqdmx1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzk1NTM4NDYsImV4cCI6MjA1NTEyOTg0Nn0.zO0rIgBz0p0xBSsMxpE06L7xFkiTG4L4BFeW5g_uZeY
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhem5pdXBqaW93dXB5YmNqdmx1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczOTU1Mzg0NiwiZXhwIjoyMDU1MTI5ODQ2fQ.qdU-r5Nn2jPRbhtniERqu_oX3nDvQaDzQyxeWzTsN1U
OPENROUTER_API_KEY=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
EOF

# Setup PM2
echo "🚀 Starting application with PM2..."
pm2 delete virol 2>/dev/null || true
pm2 start npm --name "virol" -- start
pm2 save
pm2 startup

# Setup Nginx
echo "🌐 Configuring Nginx..."
cat > /etc/nginx/sites-available/virol << 'EOF'
server {
    listen 80;
    server_name muld.xyz www.muld.xyz;
    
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

ln -sf /etc/nginx/sites-available/virol /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl restart nginx

# Setup SSL
echo "🔒 Setting up SSL..."
certbot --nginx -d muld.xyz -d www.muld.xyz --non-interactive --agree-tos --email admin@muld.xyz

echo "✅ Deployment complete!"
echo "🌐 Your application is running at: https://muld.xyz"
