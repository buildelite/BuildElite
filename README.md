<p align="center">
  <img src="https://raw.githubusercontent.com/buildelite/BuildElite/main/public/banner.png" alt="BuildElite Banner" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/buildelite/BuildElite/stargazers"><img src="https://img.shields.io/github/stars/buildelite/BuildElite?style=for-the-badge&color=6B1D2A&labelColor=1a1a1a" alt="Stars" /></a>
  <a href="https://github.com/buildelite/BuildElite/network/members"><img src="https://img.shields.io/github/forks/buildelite/BuildElite?style=for-the-badge&color=6B1D2A&labelColor=1a1a1a" alt="Forks" /></a>
  <a href="https://github.com/buildelite/BuildElite/issues"><img src="https://img.shields.io/github/issues/buildelite/BuildElite?style=for-the-badge&color=6B1D2A&labelColor=1a1a1a" alt="Issues" /></a>
  <a href="#-license"><img src="https://img.shields.io/badge/License-Proprietary-6B1D2A?style=for-the-badge&labelColor=1a1a1a" alt="License" /></a>
</p>

<br />

<p align="center">
  <strong>🚀 We build your startup from idea to launch — website, app, AI tools & growth.</strong>
</p>

<p align="center">
  BuildElite is a <b>done-for-you</b> startup build agency. We don't just consult —<br />
  we design, develop, and ship your entire product in <b>5–14 days</b>.<br />
  This repo powers our website, lead-capture system, and client pipeline.
</p>

<br />

---

<br />

## ✨ What is BuildElite?

Most agencies give you advice. **We give you a finished product.**

<table>
<tr>
<td width="50%">

### 🎯 The Problem
Founders waste months juggling freelancers, no-code tools, and half-built MVPs. They need a **website**, an **app**, **AI automation**, and **growth** — but can't afford a full team.

</td>
<td width="50%">

### 💡 Our Solution
One team. One price. Full execution. We handle **everything** — UI/UX design, development, AI integrations, SEO, and launch — delivered fast with founder-level care.

</td>
</tr>
</table>

<br />

## 📦 Service Packages

<table>
<tr>
<td align="center" width="33%">

### 🟢 Starter
**"Get Online"**

Website or App (custom/no-code)
Professional UI/UX design
Mobile-responsive

**⏱ 5–7 days**

</td>
<td align="center" width="33%">

### 🔵 Growth
**"Launch + Automate"**

Everything in Starter, plus:
AI Tool (chatbot / WhatsApp bot)
Basic automation workflows

**⏱ 7–10 days**

</td>
<td align="center" width="33%">

### 🟣 Elite
**"Launch + Grow"**

Everything in Growth, plus:
SEO (on-page + off-page)
Analytics & social proof setup

**⏱ 10–14 days**

</td>
</tr>
</table>

<br />

## 🏆 Why BuildElite?

<table>
<tr>
<td align="center">⚡</td>
<td><strong>Done-for-you execution</strong> — not just consulting or templates</td>
</tr>
<tr>
<td align="center">🚀</td>
<td><strong>Fast delivery</strong> — launch in days, not months</td>
</tr>
<tr>
<td align="center">🤖</td>
<td><strong>AI-powered stack</strong> — chatbots, voice agents, automation built-in</td>
</tr>
<tr>
<td align="center">👤</td>
<td><strong>Founder-led</strong> — senior engineers ship your product personally</td>
</tr>
</table>

<br />

---

<br />

## 🛠️ Tech Stack

> The same stack we use to build for our clients — battle-tested and modern.

<table>
<tr>
<td><img src="https://img.shields.io/badge/Next.js_16-black?style=flat-square&logo=nextdotjs&logoColor=white" /></td>
<td><img src="https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black" /></td>
<td><img src="https://img.shields.io/badge/Tailwind_CSS_4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white" /></td>
<td><img src="https://img.shields.io/badge/Framer_Motion_12-FF0055?style=flat-square&logo=framer&logoColor=white" /></td>
</tr>
<tr>
<td><img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" /></td>
<td><img src="https://img.shields.io/badge/Python_3.10+-3776AB?style=flat-square&logo=python&logoColor=white" /></td>
<td><img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" /></td>
<td><img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" /></td>
</tr>
<tr>
<td><img src="https://img.shields.io/badge/Vercel-black?style=flat-square&logo=vercel&logoColor=white" /></td>
<td><img src="https://img.shields.io/badge/Railway-0B0D0E?style=flat-square&logo=railway&logoColor=white" /></td>
<td><img src="https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white" /></td>
<td><img src="https://img.shields.io/badge/Calendly-006BFF?style=flat-square&logo=calendly&logoColor=white" /></td>
</tr>
</table>

<br />

## 🏗 Architecture

```mermaid
graph TB
    subgraph CLIENT ["🖥️ Client Browser"]
        A[User visits BuildElite site]
    end

    subgraph FRONTEND ["⚡ Next.js Frontend — Vercel"]
        B[🏠 Home Page<br/>Hero + Lead Capture]
        C[📋 Services Page]
        D[💰 Pricing Page]
        E[👥 About Page]
        F[📬 Contact Page<br/>+ Calendly Embed]
    end

    subgraph BACKEND ["🔧 FastAPI Backend — Railway"]
        G[POST /submit<br/>Lead Capture]
        H[GET /leads<br/>Lead Dashboard]
    end

    subgraph DATABASE ["🗄️ Database"]
        I[(PostgreSQL<br/>Supabase / Neon)]
    end

    A --> B & C & D & E & F
    B & F -->|Form Submission| G
    G --> I
    H --> I

    style CLIENT fill:#1a1a1a,stroke:#6B1D2A,color:#fff
    style FRONTEND fill:#1a1a1a,stroke:#6B1D2A,color:#fff
    style BACKEND fill:#1a1a1a,stroke:#6B1D2A,color:#fff
    style DATABASE fill:#1a1a1a,stroke:#6B1D2A,color:#fff
```

<br />

---

<br />

## 🚀 Getting Started

### Prerequisites

| Tool | Version | Required |
|------|---------|----------|
| Node.js | ≥ 18 | ✅ |
| Python | ≥ 3.10 | ✅ (backend) |
| Docker | Latest | ❌ (optional) |

### 1️⃣ Clone & Install

```bash
git clone https://github.com/buildelite/BuildElite.git
cd BuildElite
npm install
```

### 2️⃣ Run the Frontend

```bash
npm run dev
```
> 🌐 Open **http://localhost:3000**

### 3️⃣ Run the Backend

```bash
cd backend
python -m venv .venv

# Activate the virtual environment
.\.venv\Scripts\Activate.ps1        # Windows PowerShell
# source .venv/bin/activate          # macOS / Linux

pip install -r requirements.txt
```

```bash
# Set database URL (SQLite for local dev)
$env:DATABASE_URL="sqlite:///./dev.db"   # PowerShell
# export DATABASE_URL="sqlite:///./dev.db"  # Bash

uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
> 📖 Swagger UI at **http://127.0.0.1:8000/docs**

### 4️⃣ Docker Postgres *(optional)*

```bash
docker compose up -d
# Update DATABASE_URL to your Postgres connection string
```

<br />

---

<br />

## 📁 Project Structure

```
BuildElite/
│
├── 🌐 src/app/                  ← Next.js App Router
│   ├── page.tsx                 # Home — hero section + lead form
│   ├── services/page.tsx        # Services breakdown
│   ├── pricing/page.tsx         # Pricing tiers
│   ├── about/page.tsx           # About the team
│   ├── contact/page.tsx         # Contact form + Calendly
│   ├── layout.tsx               # Root layout + fonts
│   └── globals.css              # Design system
│
├── 🧩 src/components/           ← Shared UI Components
│   ├── Navbar.tsx               # Navigation bar
│   ├── Footer.tsx               # Footer
│   └── Motion.tsx               # Framer Motion wrappers
│
├── ⚙️ backend/                   ← FastAPI Server
│   ├── app/                     # API application
│   ├── requirements.txt         # Python deps
│   ├── test_api.py              # Smoke tests
│   └── .env.example             # Env template
│
├── 📚 docs/                      ← Internal Documentation
│   ├── PRD.md                   # Product requirements
│   ├── DESIGN.md                # Design system notes
│   ├── OFFER.md                 # Service packages
│   └── TECH_STACK.md            # Stack decisions
│
├── docker-compose.yml           # Local Postgres
├── package.json                 # Node config
└── tsconfig.json                # TypeScript config
```

<br />

## 📡 API Reference

<table>
<tr>
<th>Method</th>
<th>Endpoint</th>
<th>Body</th>
<th>Description</th>
</tr>
<tr>
<td><code>POST</code></td>
<td><code>/submit</code></td>
<td>

```json
{
  "name": "string",
  "email": "string",
  "idea": "string"
}
```

</td>
<td>Capture a new lead from the contact form</td>
</tr>
<tr>
<td><code>GET</code></td>
<td><code>/leads</code></td>
<td>—</td>
<td>Retrieve all captured leads</td>
</tr>
</table>

<br />

## 🚢 Deployment

| Layer | Platform | Config |
|-------|----------|--------|
| **Frontend** | Vercel | Auto-deploy on push to `main` |
| **Backend** | Railway / Render | Set `DATABASE_URL` env var |
| **Database** | Supabase / Neon | Managed PostgreSQL |
| **Domain** | Hostinger | DNS → Vercel + backend host |

<details>
<summary><strong>📋 Environment Variables</strong></summary>

<br />

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | PostgreSQL or SQLite connection string |
| `OPENAI_API_KEY` | ❌ | For AI chatbot features |
| `CALENDLY_URL` | ❌ | Custom Calendly scheduling link |

</details>

<br />

---

<br />

## 🤝 Contributing

1. **Fork** this repository
2. **Branch** — `git checkout -b feat/amazing-feature`
3. **Commit** — `git commit -m "feat: add amazing feature"`
4. **Push** — `git push origin feat/amazing-feature`
5. **PR** — Open a pull request against `main`

> 💬 **Tip:** Open an issue first for significant changes so we can discuss the approach.

<br />

## 📄 License

This project is **proprietary**. All rights reserved.
For licensing inquiries, please contact the BuildElite team.

<br />

---

<p align="center">
  <br />
  <strong>Built with ❤️ by <a href="https://github.com/buildelite">BuildElite</a></strong>
  <br />
  <sub>Turning ideas into launched products — fast.</sub>
  <br /><br />
  <a href="https://github.com/buildelite/BuildElite">
    <img src="https://img.shields.io/badge/⭐_Star_this_repo-6B1D2A?style=for-the-badge&labelColor=1a1a1a" alt="Star this repo" />
  </a>
</p>
