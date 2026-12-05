# SmartMudi — Round 1 Static Frontend Prototype

> **Tagline:** *Stock Smart. Buy Better. Grow Faster.*  
> **Team:** The Digital Dokandars  
> **Competition:** Aethermind 2026 (BRAC University Computer Club — BUCC)  
> **Category:** 2.3 Daily Goods (FMCG) and Retail  
> **Primary UN SDG:** SDG 8 – Decent Work and Economic Growth (Target 8.3)

---

## 1. Project Overview

**SmartMudi** is a planned AI-powered B2B retail management platform designed for small neighborhood grocery shops (*Mudi Dokans*) in Bangladesh. Small shopkeepers often track stock manually, leading to unexpected stockouts, shelf expiry losses, time-consuming supplier coordination, and missed wholesale savings.

### Signature Feature: Smart Refill Radar
Smart Refill Radar analyzes product stock levels and sales history to recommend:
- Which products need restocking and when they risk running out.
- How much stock should be purchased for a chosen coverage window.
- Which supplier offers a better listed wholesale price.

---

## 2. Competition Compliance (Round 1 — Pre–December 11, 2026)

Per **Aethermind 2026 Rulebook Sections 3.2 and 5.3**:
- **Static Frontend & Documentation Only:** Prior to **December 11, 2026 at 12:00 PM**, this repository contains **only** the Round 1 static frontend UI prototype (HTML, CSS, vanilla JavaScript) and project documentation.
- **No Backend, Database, API, or AI Code:** No FastAPI backend, PostgreSQL schema, live API integration, or Python/pandas forecasting code has been implemented in Round 1.
- **Transparent Sample Data:** All inventory counts, sales charts, supplier quotes, and Smart Refill Radar recommendations shown in the UI are **illustrative sample data** and browser-only simulations. They do not represent live or verified market prices or real store telemetry.

---

## 3. Implemented Round 1 Frontend Pages

All 8 pages share a consistent Forest Green / Bright Green / White SaaS layout (`css/styles.css` + `js/layout.js`) with desktop sidebar navigation, mobile slide-out drawer, and thumb-friendly mobile bottom navigation:

1. `index.html` — **Overview Dashboard:** Sample KPI cards, 7-day sales vs. restock SVG chart, priority alerts preview, and Smart Refill Radar snapshot.
2. `refill-radar.html` — **Smart Refill Radar:** Interactive target coverage slider (5–21 days), urgency filters, dynamically computed sample days-left and suggested refill quantities, and one-click add-to-cart.
3. `inventory.html` — **Inventory Management:** Search, category/status filters, inline `-1 Sale` / `+5 Stock` controls, expiry status badges, and browser-session `+ Add Sample Product` modal.
4. `suppliers.html` — **Supplier Price Comparison:** Side-by-side illustrative wholesale quotes across 4 sample distributors and savings matrix.
5. `alerts.html` — **Stock & Expiry Alerts:** Tabbed alert center (`All`, `Low Stock`, `Expiry Risk`) with refill queueing, clearance flagging, and dismissal.
6. `analytics.html` — **Sales Analytics:** `7-Day` / `30-Day` sample toggle, SVG charts, category revenue share, and top-moving Mudi Dokan SKUs.
7. `restock.html` — **Digital Restocking:** Restock cart grouped by supplier, MOQ checks, BDT (`৳`) subtotals, and printable Prototype Purchase Order draft modal.
8. `about.html` — **SDG 8 & Architecture Roadmap:** SDG 8 Target 8.3 alignment and planned Round 3 technology stack.

---

## 4. UN SDG Alignment

- **SDG 8 – Decent Work and Economic Growth (Target 8.3):** Promotes development-oriented digital tools that support productive activities, decent work, and the formalization and growth of micro- and small-sized grocery enterprises (*Mudi Dokans*) in Bangladesh by reducing stockouts, cutting manual tracking time, and improving wholesale purchasing decisions.

---

## 5. Planned Technology Stack (Round 3: Dec 11–20, 2026)

To be built strictly during the official 10-day Round 3 building window:
- **Frontend:** HTML, CSS, JavaScript
- **Backend API:** Python FastAPI
- **Database:** PostgreSQL
- **Forecasting & Analytics:** Python & `pandas` for demand forecasting and reorder optimization

See [`docs/WEBSITE_STRUCTURE_PLAN.md`](docs/WEBSITE_STRUCTURE_PLAN.md) and [`docs/ROUND3_ARCHITECTURE_ROADMAP.md`](docs/ROUND3_ARCHITECTURE_ROADMAP.md) for full details.

---

## 6. Running the Static Prototype Locally

Because this is a pure static frontend:
- Open `index.html` directly in a browser, **or**
- Serve via any static HTTP server (e.g., `npx serve .` or VS Code Live Server) and deploy directly to GitHub Pages, Vercel, or Netlify.

---

## 7. Open-Source License & Tools Disclosure (Rulebook Sec. 7.1 & 7.2)

- **License:** MIT License (see [`LICENSE`](LICENSE)).
- **External Fonts & Assets:** Google Fonts (`Plus Jakarta Sans` and `Inter`), official SmartMudi brand logo (`assets/smartmudi-logo.jpg`), and inline custom SVG icons/charts.
- **AI Assistance Disclosure (Section 7.2):** AI coding assistance (Google Antigravity) was used to structure and scaffold the Round 1 static HTML/CSS/JS prototype and project documentation from the team's official brief, logo, and competition guidelines.
