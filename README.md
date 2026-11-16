# Chinmaya Kumar Mishra – Full-Stack & AppSec Monorepo

> **Full-Stack Developer · Application Security**  
> *Building secure web applications, AI integrations, and developer security tooling.*

Live Website: **[chinmayakumarmishra.sbs](https://chinmayakumarmishra.sbs)**

---

## 📂 Monorepo Structure

```
.
├── frontend/                  # Next.js 15 App Router Frontend
│   ├── app/                   # App Router pages, SEO metadata, sitemap, robots, manifest
│   ├── components/            # UI components, animated background, modals, navigation
│   ├── data/                  # Portfolio data and technical blog posts
│   ├── lib/                   # Motion variants and shared utilities
│   ├── public/                # Static assets, icons, resumes, and OG images
│   ├── scripts/               # Asset generation and SEO validation utilities
│   ├── Dockerfile             # Multi-stage production container build
│   └── package.json           # Frontend dependencies (React 19, Tailwind CSS, Framer Motion)
│
├── backend/                   # Node.js & Express REST API Backend
│   ├── src/                   # Server source code, routes, controllers, middleware
│   ├── .env.example           # Environment variable template
│   ├── package.json           # Backend dependencies (Express, CORS, Dotenv)
│   └── README.md              # Backend documentation & setup guide
│
├── package.json               # Monorepo root scripts
└── README.md                  # Project overview
```

---

## 🚀 Quick Start

### 1. Run Frontend (Next.js)
```bash
# From root:
npm run dev:frontend

# Or directly in frontend folder:
cd frontend
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### 2. Run Backend (Express API)
```bash
# From root:
npm run dev:backend

# Or directly in backend folder:
cd backend
npm install
npm run dev
```
Backend runs at [http://localhost:5000](http://localhost:5000) with health check at `http://localhost:5000/api/health`.

### 3. Build Production Frontend
```bash
npm run build:frontend
```
