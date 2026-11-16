# Portfolio Backend Service

REST API service built with Node.js and Express to handle contact submissions, health checks, and future backend security tooling.

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### 3. Run Development Server
```bash
npm run dev
```

### Endpoints
* `GET /api/health` — Service health check & uptime.
* `POST /api/contact` — Handles contact form submissions.
