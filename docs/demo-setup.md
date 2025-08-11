# Demo Site Setup

## Overview
CredentialGuard demo site is deployed on Railway (free tier) with sample data and AI-enhanced OCR.

## Demo Credentials
- **URL**: https://credentialguard-demo.up.railway.app
- **Admin**: admin@demo.credentialguard.com
- **Password**: demo123

## Features Demonstrated
- ✅ JWT authentication with refresh tokens
- ✅ Role-based access control (admin/manager/viewer)
- ✅ Organization and people management
- ✅ File upload with OCR processing
- ✅ AI-enhanced credential analysis (DeepSeek integration)
- ✅ Background job processing with BullMQ
- ✅ MongoDB data persistence
- ✅ Redis job queue

## Local Demo Setup
1. Clone the repository
2. Set environment variables:
   ```bash
   export DEEPSEEK_API_KEY=your_key_here
   export DEEPSEEK_API_URL=https://api.deepseek.com/v1/chat/completions
   ```
3. Run the seed script:
   ```bash
   node scripts/seed-demo-data.js
   ```
4. Start services:
   ```bash
   docker compose up --build
   ```

## Demo Data
- **Organization**: Demo Organization
- **People**: 3 sample employees with different departments
- **Credentials**: Upload any PDF/image to test OCR + AI analysis

## AI Integration
- **Provider**: DeepSeek (free tier available)
- **Features**: Automatic credential type detection, issuer extraction, date parsing
- **Fallback**: Tesseract OCR when AI is unavailable

## Deployment
Use the deployment script:
```bash
chmod +x scripts/deploy-demo.sh
./scripts/deploy-demo.sh
```

## Monitoring
- **Health Check**: `/api/health`
- **Worker Status**: Check Redis queue depth
- **Logs**: Docker container logs
