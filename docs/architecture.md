### Architecture

**Components**

- Backend: Express TypeScript API, Mongoose, JWT auth, RBAC middleware
- Worker: BullMQ consumer, OCR adapter via Tesseract for dev
- Frontend: React + Vite + TypeScript
- Infra: Docker Compose for local, optional k8s stubs

**Data models**

- Org, User, Person, Credential, JobLog

**Queues**

- `ocr` queue with exponential backoff and idempotent updates keyed by `fileKey`

**Security**

- Short-lived access tokens, refresh tokens
- Bcrypt password hashing
- CORS restricted to frontend URL in dev


