<p align="center">
  <img src="public/favicon.ico" alt="BuildElite Logo" width="80" />
</p>

<h1 align="center">BuildElite</h1>

<p align="center">
  <strong>From Idea → Launch — We Build Your Startup.</strong><br />
  Premium done-for-you startup build agency — websites, apps, AI tools & growth.
</p>

<p align="center">
  <a href="#-quick-start"><img src="https://img.shields.io/badge/Quick%20Start-▶-6B1D2A?style=for-the-badge" alt="Quick Start" /></a>&nbsp;
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Tailwind-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Framer%20Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#%EF%B8%8F-tech-stack)
- [Architecture](#-architecture)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [API Reference](#-api-reference)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🔍 Overview

**BuildElite** is the full-stack marketing & lead-capture platform for a startup build agency. It combines a high-conversion Next.js frontend with a FastAPI backend to capture, store, and manage inbound leads — all wrapped in a premium burgundy/cream dark design with smooth Framer Motion animations.

### Key Features

| Feature | Description |
|---|---|
| 🎨 **Premium Design** | Burgundy & cream dark theme with glassmorphism effects and micro-animations |
| 📄 **5-Page Site** | Home · Services · Pricing · About · Contact |
| 📬 **Lead Capture** | Forms → FastAPI → PostgreSQL pipeline with instant confirmation |
| 📅 **Calendly Integration** | Embedded booking widget for direct lead scheduling |
| ⚡ **Performance** | Server-side rendering, optimised images, and Tailwind v4 |
| 🤖 **AI-Ready** | Backend scaffolded for OpenAI chatbot & WhatsApp bot endpoints |

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | Next.js 16, React 19, Tailwind CSS 4 | SSR, routing, responsive UI |
| **Animations** | Framer Motion 12 | Page transitions, scroll reveals |
| **Backend** | FastAPI (Python) | REST API, form handling, lead storage |
| **Database** | PostgreSQL (Supabase / Neon) — SQLite for local dev | Persistent lead storage |
| **Hosting** | Vercel (frontend) · Railway / Render (backend) | Production deployment |
| **Analytics** | Google Analytics · Microsoft Clarity | Traffic & heatmap tracking |

---

## 🏗 Architecture

```
┌──────────────────────────────────────────────────┐
│                    Client Browser                │
└──────────────────────┬───────────────────────────┘
                       │
          ┌────────────▼────────────┐
          │   Next.js Frontend      │
          │   (Vercel / localhost)   │
          │                         │
          │  ┌───────────────────┐  │
          │  │  Pages            │  │
          │  │  Home · Services  │  │
          │  │  Pricing · About  │  │
          │  │  Contact          │  │
          │  └───────────────────┘  │
          │  ┌───────────────────┐  │
          │  │  Components       │  │
          │  │  Navbar · Footer  │  │
          │  │  Motion wrappers  │  │
          │  └───────────────────┘  │
          └────────────┬────────────┘
                       │ REST API calls
          ┌────────────▼────────────┐
          │   FastAPI Backend       │
          │   (Railway / localhost)  │
          │                         │
          │   POST /submit          │
          │   GET  /leads           │
          └────────────┬────────────┘
                       │
          ┌────────────▼────────────┐
          │   PostgreSQL / SQLite   │
          │   Lead Storage          │
          └─────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.10 (for the backend)
- **Docker** (optional — for local Postgres)

### 1. Frontend

```bash
# Clone & install
git clone https://github.com/buildelite/BuildElite.git
cd BuildElite
npm install

# Start the dev server
npm run dev
# → http://localhost:3000
```

### 2. Backend (FastAPI)

```bash
cd backend

# Create a virtual environment (recommended)
python -m venv .venv
.\.venv\Scripts\Activate.ps1        # Windows PowerShell
# source .venv/bin/activate          # macOS / Linux

# Install dependencies
pip install -r requirements.txt

# Configure database (SQLite for quick local dev)
$env:DATABASE_URL="sqlite:///./dev.db"

# Launch the API server
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
# → Swagger UI: http://127.0.0.1:8000/docs
```

### 3. Docker Postgres (optional)

```bash
docker compose up -d
# Then point DATABASE_URL to the Postgres instance
# and restart the FastAPI server.
```

---

## 📁 Project Structure

```
BuildElite/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Home (hero + lead capture)
│   │   ├── layout.tsx          # Root layout, fonts, metadata
│   │   ├── globals.css         # Tailwind base + custom styles
│   │   ├── about/              # About page
│   │   ├── contact/            # Contact page + Calendly
│   │   ├── pricing/            # Pricing tiers
│   │   └── services/           # Services breakdown
│   └── components/
│       ├── Navbar.tsx           # Site navigation
│       ├── Footer.tsx           # Site footer
│       └── Motion.tsx           # Framer Motion wrapper utils
├── backend/
│   ├── app/                    # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   ├── test_api.py             # API smoke tests
│   └── .env.example            # Env var template
├── docs/                       # PRD, design notes, content plan
├── docker-compose.yml          # Local Postgres setup
├── package.json                # Node dependencies & scripts
├── tsconfig.json               # TypeScript configuration
└── README.md                   # ← You are here
```

---

## 📡 API Reference

| Method | Endpoint | Payload | Description |
|---|---|---|---|
| `POST` | `/submit` | `{ "name": string, "email": string, "idea": string }` | Submit a new lead |
| `GET` | `/leads` | — | Retrieve all captured leads |

> **Swagger UI** is auto-generated at [`/docs`](http://127.0.0.1:8000/docs) when the backend is running.

---

## 🚢 Deployment

| Service | Platform | Notes |
|---|---|---|
| Frontend | **Vercel** | Connect the repo → auto-deploys on push to `main` |
| Backend | **Railway** / **Render** | Set `DATABASE_URL` env var to production Postgres |
| Database | **Supabase** / **Neon** | Managed PostgreSQL with connection pooling |
| Domain | **Hostinger** | Point DNS records to Vercel & backend host |

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | Postgres or SQLite connection string |
| `OPENAI_API_KEY` | ❌ | For future AI chatbot features |
| `CALENDLY_URL` | ❌ | Custom Calendly scheduling link |

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch — `git checkout -b feat/your-feature`
3. **Commit** with clear messages — `git commit -m "feat: add XYZ"`
4. **Push** to your branch — `git push origin feat/your-feature`
5. **Open a Pull Request** against `main`

> Please open an issue first for major changes so we can discuss the approach.

---

## 📄 License

This project is proprietary. All rights reserved.  
For licensing inquiries, contact the BuildElite team.

---

<p align="center">
  <sub>Built with ❤️ by the <strong>BuildElite</strong> team · <a href="https://github.com/buildelite">github.com/buildelite</a></sub>
</p>
