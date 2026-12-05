# SmartMudi — Round 3 Planned Architecture Roadmap

> **Note:** Per Aethermind 2026 Rulebook Section 5.3, no backend code, database schemas, API integrations, or AI/ML implementations are written prior to **December 11, 2026 at 12:00 PM**. This document outlines our planned Round 3 architecture for evaluation of technical feasibility (Round 1 Rubric: 15%).

## 1. Planned System Components (Round 3: Dec 11–20, 2026)

1. **Static / Client Web Frontend (Already Prototyped in Round 1):**
   - Responsive SaaS interface built with HTML, CSS, and JavaScript.
   - Will be wired to FastAPI endpoints using `fetch()` after Dec 11, 2026.

2. **Backend Service (Python FastAPI):**
   - Shopkeeper authentication and multi-store session management.
   - Inventory CRUD, daily sales entry/POS logging, and batch expiry tracking.
   - Supplier catalog & digital restock order draft endpoints.

3. **Relational Data Store (PostgreSQL):**
   - Planned core entities (conceptual only for Round 1):
     - `shops`, `products`, `inventory_batches`, `sales_transactions`
     - `suppliers`, `supplier_quotes`, `restock_orders`, `alerts`

4. **Demand Forecasting Engine (Python + pandas):**
   - Computes rolling 7-day / 30-day SKU velocity, day-of-week seasonality (e.g., Thursday/Friday grocery spikes in Bangladesh), lead-time buffer, and optimal reorder quantity for **Smart Refill Radar**.
   - Ranks eligible wholesale suppliers by landed cost, minimum order threshold, and delivery window.

## 2. 10-Day Round 3 Build Milestones (Dec 11–20, 2026)

- **Days 1–2 (Dec 11–12):** Initialize FastAPI project structure and PostgreSQL database models.
- **Days 3–4 (Dec 13–14):** Implement Inventory, Sales Ledger, and Expiry Alert REST endpoints.
- **Days 5–6 (Dec 15–16):** Build `pandas` demand-forecasting pipeline for Smart Refill Radar.
- **Days 7–8 (Dec 17–18):** Connect Supplier Comparison & Digital Restocking Order APIs to frontend.
- **Days 9–10 (Dec 19–20):** End-to-end testing, sample store seed data, and deployment verification before Demo Day (Dec 21).
