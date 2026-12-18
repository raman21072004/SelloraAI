# SelloraAI 🚀

> **A High-Performance Microservices-Based Creator Commerce Platform with Agentic AI Analytics**

SelloraAI is an end-to-end digital commerce ecosystem designed for creators and digital sellers. Built with a distributed microservices architecture, SelloraAI features an intelligent API Gateway, multi-tier Redis caching and distributed rate limiting, BullMQ asynchronous job queues for transactional notifications, Razorpay payment verification with revenue split automation, and a LangChain-powered analytics agent providing actionable business intelligence.

---

## 🏗️ System Architecture

```
                               ┌──────────────────────────┐
                               │   React 19 + Vite + RTK  │
                               │        (Frontend)        │
                               └────────────┬─────────────┘
                                            │ HTTP / JSON
                                            ▼
                               ┌──────────────────────────┐
                               │       API Gateway        │
                               │  (Port 8000 / Express)   │
                               │  - Auth Verification     │
                               │  - Redis Rate Limiter    │
                               │  - Reverse Proxy Routing │
                               └─────┬────┬─────┬────┬────┘
                                     │    │     │    │
            ┌────────────────────────┘    │     │    └───────────────────────┐
            ▼                             ▼     ▼                            ▼
  ┌───────────────────┐        ┌─────────────┐ ┌─────────────┐     ┌──────────────────┐
  │   Auth Service    │        │   Product   │ │    Order    │     │    AI Service    │
  │   (Port 8001)     │        │   Service   │ │   Service   │     │   (Port 8004)    │
  │ - Firebase Admin  │        │ (Port 8002) │ │ (Port 8003) │     │ - LangChain Agent│
  │ - Redis Sessions  │        │ - Catalog   │ │ - Razorpay  │     │ - Groq / Gemini  │
  │ - Partner Slugs   │        │ - Cache Inv │ │ - BullMQ    │     │ - Strict JSON    │
  └─────────┬─────────┘        └──────┬──────┘ └──────┬──────┘     └────────┬─────────┘
            │                         │               │                     │
            ▼                         ▼               ▼                     ▼
      MongoDB (Auth)           MongoDB (Prod)  MongoDB (Order)          Redis Cache
                                                      │
                                                      ▼
                                                BullMQ Worker
                                                (Email Queue)
```

---

## ⚡ Core Features

- **Distributed Microservices & Reverse Proxy**:
  - Centralized **API Gateway** managing route distribution, cookie-based session verification, and header propagation (`x-user-id`) to downstream services.
- **Multi-Tier Redis Architecture**:
  - **Distributed Sessions**: Secure session state stored in Redis (`session:<id>`) referenced via HttpOnly cookies.
  - **Sliding/Fixed-Window Rate Limiting**: Route-specific request throttling (`LIMITS.ai = 5/min`, `LIMITS.products = 100/min`, `LIMITS.orders = 20/min`).
  - **Query Caching & Selective Invalidation**: High-speed retrieval for products and partner profiles with active invalidation on mutations.
  - **Cost & Latency Caching for LLMs**: 10-minute TTL caching on LLM analytics outputs to prevent redundant model calls.
- **Event-Driven Background Processing (BullMQ)**:
  - Asynchronous background worker queue decoupled from user checkout flow, delivering responsive HTML receipts and partner payout notifications without blocking HTTP requests.
- **Secure Financial Workflows (Razorpay)**:
  - Cryptographic verification of transactions using **HMAC-SHA256**.
  - Automated marketplace commission splits (**95% creator / 5% platform**).
  - Minimum payout threshold validation and payout disbursement logging.
- **Agentic AI Business Intelligence (LangChain + Groq)**:
  - Analyzes partner sales velocity, revenue trends, and catalog distribution to generate strict, zero-hallucination JSON business recommendations.
- **Modern Responsive Frontend**:
  - **React 19**, TypeScript, Vite, **Redux Toolkit**, **Tailwind CSS v4**, **Shadcn/Radix UI**, and interactive **Recharts** (Radar, Bar, and Line charts).

---

## 🛠️ Tech Stack

- **Backend**: Node.js, TypeScript, Express, LangChain, BullMQ, ioredis, Mongoose, Razorpay SDK, Nodemailer.
- **Databases & Caching**: MongoDB (multi-database isolation per service), Redis.
- **Authentication**: Firebase Admin SDK, Cookie-based Redis Session Tokens.
- **Frontend**: React 19, TypeScript, Vite, Redux Toolkit, Tailwind CSS v4, Lucide Icons, Recharts, Sonner.
- **DevOps & Tooling**: Docker, Docker Compose, tsx, ESLint.

---

## 📂 Project Structure

```
SelloraAI/
├── backend/
│   ├── gateway/           # API Gateway (Reverse proxy, rate limiting, auth guard)
│   ├── services/
│   │   ├── ai/            # AI service (LangChain, Groq/Gemini, analytics agent)
│   │   ├── auth/          # Authentication & partner profile management
│   │   ├── order/         # Order processing, Razorpay HMAC, BullMQ email worker
│   │   └── product/       # Digital product catalog & inventory
│   ├── shared/            # Shared Redis client and utilities
│   └── docker-compose.yml # Docker Compose configuration
└── frontend/              # React 19 + TypeScript + Vite SPA
```

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Docker](https://www.docker.com/) & Docker Compose
- [Redis](https://redis.io/) (or run via Docker)
- [MongoDB](https://www.mongodb.com/) (local or MongoDB Atlas)

### 2. Clone the Repository
```bash
git clone https://github.com/raman21072004/SelloraAI.git
cd SelloraAI
```

### 3. Setup Environment Variables
Copy `.env.example` to `.env` in each service directory and populate the required credentials:
```bash
# Gateway
cp backend/gateway/.env.example backend/gateway/.env

# Services
cp backend/services/ai/.env.example backend/services/ai/.env
cp backend/services/auth/.env.example backend/services/auth/.env
cp backend/services/order/.env.example backend/services/order/.env
cp backend/services/product/.env.example backend/services/product/.env

# Frontend
cp frontend/.env.example frontend/.env
```

### 4. Run All Backend Services with Docker Compose (Recommended)
```bash
cd backend
docker compose up --build -d
```

Or start only Redis (`docker compose up -d redis`) and run each service in development mode:

```bash
# Gateway
cd backend/gateway && npm install && npm run dev

# Auth Service
cd backend/services/auth && npm install && npm run dev

# Product Service
cd backend/services/product && npm install && npm run dev

# Order Service
cd backend/services/order && npm install && npm run dev

# AI Service
cd backend/services/ai && npm install && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```

The application will be accessible at:
- **Frontend**: `http://localhost:5173`
- **API Gateway**: `http://localhost:8000`

---

## 📄 License
This project is open-source under the [ISC License](LICENSE).
