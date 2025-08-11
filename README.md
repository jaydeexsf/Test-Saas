# CredentialGuard

**AI-Powered Credential Management for Regulated SMBs**

## 🚀 Live Demo
- **URL**: https://credentialguard-demo.up.railway.app
- **Admin**: admin@demo.credentialguard.com
- **Password**: demo123

## ✨ Features
- 🔐 JWT authentication with RBAC (admin/manager/viewer)
- 📄 AI-enhanced OCR with DeepSeek integration
- 👥 Organization and people management
- 📤 File upload with background processing
- 🔍 Automatic credential analysis and expiry detection
- 📊 Dashboard with health metrics
- 🚀 Background job processing with BullMQ
- 🐳 Docker Compose for local development

## 🏃‍♂️ Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- DeepSeek API key (optional, for AI features)

### Local Development
1. **Clone and setup**:
   ```bash
   git clone <repo-url>
   cd credentialguard
   ```

2. **Set environment variables** (optional, for AI features):
   ```bash
   export DEEPSEEK_API_KEY=your_key_here
   export DEEPSEEK_API_URL=https://api.deepseek.com/v1/chat/completions
   ```

3. **Start services**:
   ```bash
   docker compose up --build
   ```

4. **Seed demo data** (optional):
   ```bash
   node scripts/seed-demo-data.js
   ```

5. **Open the app**: http://localhost:5173

## 🏗️ Architecture

### Services
- **Backend**: Express + TypeScript + Mongoose API
- **Worker**: BullMQ consumer with OCR + AI processing
- **Frontend**: React + Vite + TypeScript + Tailwind
- **Database**: MongoDB with Mongoose ODM
- **Queue**: Redis with BullMQ
- **Storage**: MinIO (S3-compatible)

### AI Integration
- **Primary**: DeepSeek API for credential analysis
- **Fallback**: Tesseract.js for local OCR
- **Features**: Type detection, issuer extraction, date parsing

## 📚 API Examples

### Authentication
```bash
# Register
POST /api/auth/register
{
  "orgName": "My Company",
  "name": "John Doe",
  "email": "john@company.com",
  "password": "secure123"
}

# Login
POST /api/auth/login
{
  "email": "john@company.com",
  "password": "secure123"
}
```

### People Management
```bash
# List people
GET /api/people
Authorization: Bearer <token>

# Create person
POST /api/people
{
  "name": "Jane Smith",
  "employeeId": "EMP001"
}
```

### File Upload
```bash
# Upload credential
POST /api/uploads
Content-Type: multipart/form-data
Authorization: Bearer <token>

file: <file>
personId: <person_id>
```

## 🔧 Development

### Scripts
```bash
npm run build          # Build all packages
npm run dev            # Start with Docker Compose
npm run lint           # Lint all packages
npm run typecheck      # Type check all packages
npm run test           # Run tests
```

### Environment Variables
See `.env.example` for all available options.

## 🚀 Deployment

### Demo Site
The demo is automatically deployed to Railway:
```bash
./scripts/deploy-demo.sh
```

### Production
1. Set production environment variables
2. Build Docker images
3. Deploy to your preferred platform (AWS, GCP, Azure)

## 📖 Documentation
- [Architecture](./docs/architecture.md)
- [90-Day Plan](./docs/90-day-plan.md)
- [Demo Setup](./docs/demo-setup.md)
- [API Specification](./openapi.yaml)

## 🤝 Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License
MIT License - see LICENSE file for details


