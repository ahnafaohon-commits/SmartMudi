<div align="center">
  <img src="assets/smartmudi-logo.jpg" alt="SmartMudi logo" width="150" />
  <h1>SmartMudi</h1>
  <h3>Stock Smart. Buy Better. Grow Faster.</h3>
  <p><strong>An AI-powered B2B retail management platform concept for neighborhood grocery shops in Bangladesh.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Competition-Aethermind%202026-14532d?style=for-the-badge" alt="Aethermind 2026" />
    <img src="https://img.shields.io/badge/Stage-Round%201%20Prototype-2563eb?style=for-the-badge" alt="Round 1 prototype" />
    <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-f59e0b?style=for-the-badge" alt="HTML CSS JavaScript" />
    <img src="https://img.shields.io/badge/License-MIT-16a34a?style=for-the-badge" alt="MIT License" />
  </p>

  <p><em>Built by The Digital Dokandars for the Aethermind 2026 National Innovation Challenge.</em></p>
</div>

---

## 📌 Project at a Glance

**SmartMudi** is a planned retail-management platform designed to help small neighborhood grocery shops (*Mudi Dokans*) in Bangladesh make more organized inventory and purchasing decisions. It aims to reduce the everyday difficulties of manual stock tracking, unexpected stockouts, expiry losses, and supplier price comparison.

The Round 1 submission is a **static, interactive frontend prototype** that demonstrates the proposed user experience using illustrative sample data. The future product direction includes a backend, database, and demand-forecasting capabilities.

| Project detail | Information |
|---|---|
| **Team** | The Digital Dokandars |
| **Competition** | Aethermind 2026 — BRAC University Computer Club (BUCC) |
| **Category** | 2.3 — Daily Goods (FMCG) and Retail |
| **Primary SDG** | SDG 8 — Decent Work and Economic Growth, Target 8.3 |
| **Current submission** | Round 1 static frontend prototype |

## 📖 Table of Contents

- [Prototype Workflow](#-prototype-workflow)
- [The Problem](#-the-problem)
- [Our Solution](#-our-solution)
- [Signature Feature: Smart Refill Radar](#-signature-feature-smart-refill-radar)
- [How the Prototype Works](#-how-the-prototype-works)
- [Implemented Features](#-implemented-features)
- [Prototype Scope and Limitations](#-prototype-scope-and-limitations)
- [Aethermind 2026 Round 1 Compliance](#-aethermind-2026-round-1-compliance)
- [Technology](#-technology)
- [Project Structure](#-project-structure)
- [Planned Architecture](#-planned-architecture-round-3)
- [Development Roadmap](#-development-roadmap)
- [SDG Alignment](#-sustainable-development-goals)
- [Run Locally](#-run-locally)
- [Team](#-team)
- [License and Acknowledgements](#-license-and-acknowledgements)

## 🖥️ Prototype Workflow

The Round 1 prototype is organized around a practical shopkeeper workflow: review the store, identify products that need attention, check stock and expiry risks, compare sample supplier prices, and prepare a restock list. The diagram below illustrates how the main prototype areas fit together.

```mermaid
flowchart LR
    A[Overview Dashboard] --> B[Smart Refill Radar]
    A --> C[Inventory Management]
    C --> D[Stock & Expiry Alerts]
    B --> E[Supplier Comparison]
    E --> F[Digital Restocking]
    A --> G[Sales Analytics]
```

**Explore the implemented pages:**

| Prototype area | Source page |
|---|---|
| Overview Dashboard | [`index.html`](index.html) |
| Smart Refill Radar | [`refill-radar.html`](refill-radar.html) |
| Inventory Management | [`inventory.html`](inventory.html) |
| Supplier Comparison | [`suppliers.html`](suppliers.html) |
| Stock & Expiry Alerts | [`alerts.html`](alerts.html) |
| Sales Analytics | [`analytics.html`](analytics.html) |
| Digital Restocking | [`restock.html`](restock.html) |
| About & SDG Impact | [`about.html`](about.html) |

## 🎯 The Problem

Small grocery shop owners often manage their inventory using notebooks, memory, or basic spreadsheets. This can make it difficult to:

- Notice low-stock products before they run out.
- Track products that are approaching their expiry dates.
- Estimate how much stock should be purchased for the coming days.
- Compare wholesale prices and minimum order quantities across suppliers.
- Keep sales, inventory, and restocking decisions organized in one place.

These everyday challenges can lead to lost sales, avoidable waste, and time-consuming purchasing decisions.

## 💡 Our Solution

SmartMudi proposes a simple digital workspace that brings essential shop-management activities together. The platform is designed around a shopkeeper's daily workflow: check the store, identify items that need attention, compare supplier offers, and prepare a restock list.

The long-term vision is to use sales and inventory data to provide more useful restocking recommendations. The current prototype demonstrates the interface and browser-based interactions for that proposed workflow; it does **not** yet provide live AI forecasting or real supplier integrations.

## 🧭 Signature Feature: Smart Refill Radar

**Smart Refill Radar** is the central idea behind SmartMudi. It is intended to help shopkeepers make better restocking decisions by bringing together stock levels, sales movement, and supplier pricing.

In the current prototype, the feature demonstrates sample-based recommendations such as:

- Products that may need attention based on their illustrative stock levels.
- Estimated days of stock remaining using sample data.
- Suggested refill quantities for a selected coverage period.
- A comparison of illustrative supplier prices.
- A shortcut for adding suggested items to the restock cart.

> **Prototype notice:** These recommendations are calculated from demonstration data in the browser. They are not generated by a trained AI model and should not be treated as live business or purchasing advice.

## 🔄 How the Prototype Works

1. **Check the Overview:** View sample store KPIs, sales activity, alerts, and a Smart Refill Radar preview.
2. **Review Inventory:** Search and filter products, inspect stock and expiry indicators, and try the sample stock controls.
3. **Compare Suppliers:** Review illustrative wholesale quotes from sample distributors.
4. **Prepare a Restock List:** Add products to the restock cart, review supplier-grouped subtotals, and open a printable purchase-order draft.
5. **Monitor Alerts and Analytics:** Explore sample low-stock and expiry alerts, sales trends, and category-level summaries.

## ✨ Implemented Features

The Round 1 prototype contains eight connected frontend pages:

| Page | File | What you can explore |
|---|---|---|
| **Overview Dashboard** | `index.html` | Sample KPI cards, a 7-day sales-versus-restock chart, priority alerts, and a Smart Refill Radar snapshot. |
| **Smart Refill Radar** | `refill-radar.html` | Coverage-period slider, urgency filters, sample days-left estimates, suggested refill quantities, and add-to-cart interaction. |
| **Inventory Management** | `inventory.html` | Product search, category and status filters, stock controls, expiry indicators, and an add-sample-product modal. |
| **Supplier Comparison** | `suppliers.html` | Side-by-side illustrative wholesale quotes from four sample distributors and a savings comparison. |
| **Stock & Expiry Alerts** | `alerts.html` | Alert tabs for all alerts, low stock, and expiry risk, with queue, clearance, and dismiss actions. |
| **Sales Analytics** | `analytics.html` | 7-day and 30-day sample views, SVG charts, category revenue share, and top-moving products. |
| **Digital Restocking** | `restock.html` | Supplier-grouped restock cart, quantity controls, BDT subtotals, and a printable purchase-order draft. |
| **About & SDG Impact** | `about.html` | Project background, SDG 8 alignment, and the planned technology direction. |

### Interface and usability

- Responsive layout for desktop and mobile screens.
- Shared navigation with a desktop sidebar, mobile slide-out drawer, and mobile bottom navigation.
- Consistent forest-green, bright-green, and white visual identity.
- Browser-based demo state with a reset option.
- Sample-data notices and prototype disclaimers throughout the experience.

## ⚠️ Prototype Scope and Limitations

This repository represents the **Round 1 static frontend prototype**. The current version uses HTML, CSS, vanilla JavaScript, and illustrative data to demonstrate the proposed product experience.

**The current prototype does not include:**

- A live backend service or user authentication.
- A production database or persistent multi-user store accounts.
- Real AI or machine-learning demand forecasting.
- Live supplier catalogues, verified wholesale prices, or order placement.
- Integration with point-of-sale systems or external retail platforms.

Inventory values, charts, supplier quotes, and recommendations are sample content. Browser interactions are demonstrations and do not update a live store. The prototype is not a production-ready inventory system.

This distinction is intentional: the repository documents what is implemented in Round 1 and separates it from the proposed future development work.

## 🏁 Aethermind 2026 Round 1 Compliance

In accordance with the competition requirements referenced by the project documentation, **before December 11, 2026 at 12:00 PM**, this repository is limited to the Round 1 static frontend prototype and project documentation. No FastAPI backend, PostgreSQL schema, live API integration, or Python/pandas forecasting implementation is included in this Round 1 submission. The planned architecture and roadmap below describe future work only.

## 🛠️ Technology

### Implemented in Round 1

| Technology | Purpose |
|---|---|
| **HTML5** | Page structure and content. |
| **CSS3** | Visual design, responsive layouts, and interface themes. |
| **Vanilla JavaScript** | Frontend interactions, sample data handling, and browser-only demo state. |
| **SVG** | Lightweight charts and interface graphics. |

### Planned for a future development phase

| Technology | Intended role |
|---|---|
| **Python + FastAPI** | Backend API and application logic. |
| **PostgreSQL** | Relational storage for shops, products, inventory, sales, suppliers, and restock orders. |
| **Python + pandas** | Sales analysis, demand estimates, and reorder calculations. |

The planned technologies above are **not implemented in the Round 1 prototype**.

## 🗂️ Project Structure

```text
SmartMudi/
├── assets/
│   └── smartmudi-logo.jpg
├── css/
│   └── styles.css
├── docs/
│   ├── WEBSITE_STRUCTURE_PLAN.md
│   └── ROUND3_ARCHITECTURE_ROADMAP.md
├── js/
│   ├── layout.js
│   ├── data.js
│   └── state.js
├── about.html
├── alerts.html
├── analytics.html
├── index.html
├── inventory.html
├── refill-radar.html
├── restock.html
├── suppliers.html
├── LICENSE
└── README.md
```

## 🏗️ Planned Architecture (Round 3)

The following diagram shows the **proposed future architecture**, not the current Round 1 implementation:

```mermaid
flowchart TD
    A[Shopkeeper] --> B[SmartMudi Web Frontend]
    B --> C[Python FastAPI Backend]
    C --> D[(PostgreSQL Database)]
    C --> E[Python and pandas Analytics]
    E --> C
    C --> B
```

The planned backend is expected to support shop and inventory management, sales records, expiry tracking, supplier catalogues, and restock-order drafts. The forecasting component is intended to estimate product demand and support Smart Refill Radar recommendations.

For the detailed proposal, see:

- [`docs/WEBSITE_STRUCTURE_PLAN.md`](docs/WEBSITE_STRUCTURE_PLAN.md)
- [`docs/ROUND3_ARCHITECTURE_ROADMAP.md`](docs/ROUND3_ARCHITECTURE_ROADMAP.md)

## 🗓️ Development Roadmap

The competition plan identifies a 10-day Round 3 development window from **December 11–20, 2026**. The following items are planned, subject to the competition schedule and technical validation:

| Planned phase | Focus |
|---|---|
| **Days 1–2 · Dec 11–12** | Set up the FastAPI project and PostgreSQL data models. |
| **Days 3–4 · Dec 13–14** | Develop inventory, sales, and expiry-alert API endpoints. |
| **Days 5–6 · Dec 15–16** | Build the initial pandas-based demand-forecasting workflow for Smart Refill Radar. |
| **Days 7–8 · Dec 17–18** | Connect supplier comparison and digital restocking workflows to the backend. |
| **Days 9–10 · Dec 19–20** | Conduct end-to-end testing, prepare sample store data, and verify deployment. |

These are roadmap goals, not claims that the features are already complete.

## 🌱 Sustainable Development Goals

SmartMudi aligns with **UN Sustainable Development Goal 8: Decent Work and Economic Growth**, particularly **Target 8.3**, which supports productive activities, entrepreneurship, and the growth of micro-, small-, and medium-sized enterprises.

By exploring more organized inventory tracking and purchasing workflows for neighborhood grocery shops, SmartMudi aims to support small retailers as they adopt practical digital tools.

## 🚀 Run Locally

The current prototype is a static website. No backend installation, database setup, or build process is required.

### Option 1: Open in a browser

1. Clone the repository:

   ```bash
   git clone https://github.com/ahnafaohon-commits/SmartMudi.git
   ```

2. Open the downloaded `SmartMudi` folder.
3. Open `index.html` in your web browser.

### Option 2: Use a local development server

From the project folder, run a static server such as VS Code Live Server or:

```bash
npx serve .
```

Then open the local URL shown in your terminal.

## 👥 Team

**The Digital Dokandars**  
Developed for the **Aethermind 2026 National Innovation Challenge**, organized by the BRAC University Computer Club (BUCC).

## 📄 License and Acknowledgements

- **License:** This project is licensed under the [MIT License](LICENSE).
- **Fonts:** Google Fonts — Plus Jakarta Sans and Inter.
- **Visual assets:** SmartMudi brand logo and custom SVG icons/charts included in the project.
- **AI-assisted development disclosure:** Google Antigravity was used as an AI-assisted development environment to help structure and scaffold the Round 1 static HTML/CSS/JavaScript prototype and project documentation, based on the team's project brief, logo, and competition guidelines.

---

<div align="center">
  <h3>SmartMudi — Stock Smart. Buy Better. Grow Faster.</h3>
  <p><em>Built with the goal of helping Bangladesh's neighborhood grocery shops make smarter everyday decisions.</em></p>
  <sub>By The Digital Dokandars · Aethermind 2026</sub>
</div>
