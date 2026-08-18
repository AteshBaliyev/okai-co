# Okai.co — SaaS Automated E-Commerce Platform

Okai.co is an all-in-one AI-driven SaaS platform designed for **eBay and Shopify sellers**. It automates product analysis, VERO brand safety protection, multi-platform price comparison, Shopify Liquid theme generation, Amazon TBA tracking conversion, Meta Ads AI scaling, and subscription-gated video masterclasses.

---

## 🚀 System Architecture & Microservices

```
okai-co/
├── frontend/               # React + Tailwind CSS + Vite (Port 3000)
├── backend/                # Node.js + Express Core API (Port 5000)
├── ai-services/            # Gemini 1.5 Flash AI Microservice (Port 5001)
├── database/               # Supabase PostgreSQL Migrations & Seeds
└── README.md
```

---

## 💻 Local Development Setup

### 1. Pre-requisites
- Node.js v18+
- npm v9+

### 2. Quick Start Command
Run all services simultaneously using npm workspace scripts:

```bash
# Clone and enter project directory
cd okai-co

# Install dependencies across all monorepo workspaces
npm install

# Start Frontend, Backend API, and AI Microservice together
npm start
```

- **Frontend Application**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **AI Microservice**: [http://localhost:5001](http://localhost:5001)

---

## ☁️ Production Deployment Guide (Vercel & Render)

### 1. Backend API Deployment (Render)
1. Log in to [Render Console](https://dashboard.render.com/).
2. Click **New + → Web Service**.
3. Connect your repository and select the `backend` directory.
4. Set Build Command: `npm install`
5. Set Start Command: `npm start`
6. Add Environment Variables:
   - `PORT`: `5000`
   - `NODE_ENV`: `production`
   - `SUPABASE_URL`: `<your-supabase-url>`
   - `SUPABASE_SERVICE_ROLE_KEY`: `<your-supabase-service-key>`
   - `AI_SERVICE_URL`: `https://okai-co-ai-services.onrender.com`

---

### 2. AI Microservice Deployment (Render)
1. Click **New + → Web Service** in Render.
2. Select the `ai-services` directory.
3. Set Build Command: `npm install`
4. Set Start Command: `npm start`
5. Add Environment Variables:
   - `PORT`: `5001`
   - `GEMINI_API_KEY`: `<your-google-gemini-api-key>`

---

### 3. Frontend Deployment (Vercel)
1. Log in to [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **Add New Project** and import the repository.
3. Set Root Directory to `frontend`.
4. Build settings will auto-detect Vite (`npm run build`, Output Directory: `dist`).
5. Add Environment Variables:
   - `VITE_FIREBASE_API_KEY`: `<your-firebase-key>`
   - `VITE_SUPABASE_URL`: `<your-supabase-url>`
   - `VITE_SUPABASE_ANON_KEY`: `<your-supabase-anon-key>`
6. Deploy! Vercel will use `frontend/vercel.json` for SPA rewrites.

---

## 🛡️ Integrated Features & Modules
1. **AI Product Analysis**: Amazon URL scraper + 80-char eBay title, HTML sales description & Item Specifics.
2. **VERO Brand Checker**: Supabase `vero_blacklist` table query + red warning banners.
3. **Price Comparison Engine**: Amazon vs Walmart vs AliExpress lowest price winner cards.
4. **Shopify Liquid Theme Builder & ZIP Exporter**: Instant `.zip` file export ready for Shopify Admin.
5. **Amazon TBA Tracker Converter**: TBA logistics to BlueCare Express (`BCE...US`) suspension-proof masking.
6. **Meta Ads Analyzer**: ROAS scaling rules, winning UGC video hooks, A/B test angles, and CBO funnel splits.
7. **User Auth & Role Subscriptions**: Standard vs Premium VIP access control, 10 Video Masterclasses, and 3PL Warehouse Solver.

---

© 2026 Okai.co. All rights reserved.
