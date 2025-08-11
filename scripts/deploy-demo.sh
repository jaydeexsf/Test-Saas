#!/bin/bash
set -e

echo "🚀 Deploying CredentialGuard Demo..."

# Build and push Docker images
echo "📦 Building Docker images..."
docker build -t credentialguard/backend:demo ./backend
docker build -t credentialguard/worker:demo ./worker
docker build -t credentialguard/frontend:demo ./frontend

# Deploy to demo environment (example: Railway, Render, or similar)
echo "🌐 Deploying to demo environment..."

# For Railway deployment (free tier)
if [ -n "$RAILWAY_TOKEN" ]; then
    echo "🚂 Deploying to Railway..."
    railway login --token $RAILWAY_TOKEN
    railway up --service credentialguard-backend
    railway up --service credentialguard-worker
    railway up --service credentialguard-frontend
fi

# For Render deployment (free tier)
if [ -n "$RENDER_TOKEN" ]; then
    echo "🎨 Deploying to Render..."
    # Add Render deployment commands
fi

echo "✅ Demo deployment complete!"
echo "🔗 Demo URL: https://credentialguard-demo.up.railway.app"
echo "📧 Admin: admin@demo.credentialguard.com"
echo "🔑 Password: demo123"
