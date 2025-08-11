### CredentialGuard

**Quickstart**

- Copy `.env.example` to `.env` at the root and set secrets
- Run: `docker compose -f infra/docker-compose.yml up --build`
- Open frontend at `http://localhost:5173`

**Services**

- Backend API at `http://localhost:4000`
- Worker consumes OCR jobs
- MongoDB at `mongodb://localhost:27017`
- Redis at `redis://localhost:6379`
- MinIO console at `http://localhost:9001`


