# SmartMudi — Website Structure & Design System Plan (Round 1)

**Team:** The Digital Dokandars  
**Competition:** Aethermind 2026 (BRAC University Computer Club)  
**Category:** 2.3 Daily Goods (FMCG) and Retail  
**Primary SDG:** SDG 8 – Decent Work and Economic Growth (Target 8.3)  
**Tagline:** *Stock Smart. Buy Better. Grow Faster.*

---

## 1. Logo & Visual Identity Analysis

The official SmartMudi logo (`assets/smartmudi-logo.jpg`) establishes the visual foundation:
- **Brand Mark:** A forest-green shopping cart topped with a striped forest/bright-green shop awning (evoking a modern neighborhood *Mudi Dokan*), filled with everyday groceries, encircled by an upward growth swoosh and bar chart arrow.
- **Wordmark:** **Smart** (Forest Green) + **Mudi** (Bright Green) with two sprouting leaves on the `i`.
- **Color System:**
  - **Forest Green (Primary):** `#0D4724` (Dark: `#083018`, Soft Tint: `#E8F3EC`)
  - **Bright Green (Accent & Growth):** `#4CB82B` (Hover: `#3FA021`, Soft Tint: `#ECF9E7`)
  - **Pure White (Cards & Sidebar):** `#FFFFFF`
  - **Canvas Background:** `#F5F8F6`
  - **Text Hierarchy:** `#12261A` (Primary), `#4A6353` (Secondary), `#6E8577` (Muted)
  - **Semantic Status Colors:** Critical (`#DC2626` / `#FEF2F2`), Warning (`#D97706` / `#FFFBEB`), Healthy (`#15803D` / `#ECFDF5`)
- **Logo Integration:** Rendered inside crisp `#FFFFFF` containers in the desktop sidebar header, mobile header, and About page so the logo blends naturally with zero background mismatch.

---

## 2. Consistent Multi-Page Layout Shell

Every page shares an identical SaaS shell injected consistently by `js/layout.js` and styled by `css/styles.css`:

1. **Desktop Left Sidebar (`264px` fixed):**
   - Official SmartMudi logo + tagline header.
   - Navigation links with active highlight + live dynamic badges (e.g., active Alert count, Restock Cart item count).
   - SDG 8 Target 8.3 + Round 1 Prototype status card at sidebar footer.
2. **Sticky Top Header Bar:**
   - Mobile hamburger toggle (hidden on desktop).
   - Current page title & short subtitle.
   - **Round 1 Sample Data Notice** pill (transparently communicates that data & prices are illustrative).
   - Quick "Reset Demo Data" button + Shopkeeper badge (*Bismillah Enterprise • Mirpur-10, Dhaka — Sample Store*).
3. **Mobile Navigation:**
   - Slide-out drawer for full menu access.
   - Sticky bottom 5-tab quick navigation bar (`Overview`, `Radar`, `Inventory`, `Alerts`, `Restock`) for effortless thumb use on smartphones.
4. **Consistent Page Footer:**
   - Round 1 Compliance & Prototype Disclaimer (sample data, illustrative prices, planned Round 3 backend/AI features).

---

## 3. Page Map (8 Connected Pages)

| Page | File | Purpose & Interactive Functionality |
| :--- | :--- | :--- |
| **Overview Dashboard** | `index.html` | 4 KPI summary cards, 7-day Sales vs. Restock SVG chart, Smart Refill Radar urgent preview, recent alerts, quick actions. |
| **Smart Refill Radar** | `refill-radar.html` | *Signature Feature.* Interactive coverage-days selector (7–21 days), urgency filters, dynamically computed Days Left, Recommended Refill Qty, Best Illustrative Supplier, and one-click `Add to Restock Cart`. |
| **Inventory Management** | `inventory.html` | Searchable & filterable SKU table/cards, stock status badges, inline `-1 Sale` / `+5 Restock` controls, `+ Add Product` modal. |
| **Supplier Price Comparison** | `suppliers.html` | Product selector + side-by-side price comparison across 4 illustrative wholesale suppliers (unit price, MOQ, delivery ETA, savings vs. avg) + `Add Best Offer to Cart`. |
| **Low Stock & Expiry Alerts** | `alerts.html` | Tabbed Alert Center (`All`, `Low Stock`, `Expiry Risk`) with urgency sorting and actions (`Queue Refill`, `Mark Clearance`, `Dismiss`). |
| **Sales Analytics** | `analytics.html` | Period toggle (`7 Days` / `30 Days`), sample revenue & margin metrics, SVG daily sales chart, category revenue share, top-selling Mudi Dokan items. |
| **Digital Restocking** | `restock.html` | Interactive Restock Cart grouped by supplier, quantity controls, BDT (`৳`) subtotals, and "Simulate Order Draft" printable preview modal. |
| **About & SDG 8 Impact** | `about.html` | Team *The Digital Dokandars*, SDG 8 Target 8.3 impact alignment, Planned Round 3 Tech Stack (FastAPI, PostgreSQL, pandas), and Round 1 compliance statement. |

---

## 4. Shared Client-Side State (`localStorage`)

To ensure every page stays synchronized without any backend or database (strictly respecting the pre–Dec 11, 2026 ban on backend/DB/AI code):
- `js/data.js` holds structured sample Bangladeshi FMCG inventory, illustrative wholesale supplier price lists, and sample 30-day sales records.
- `js/state.js` manages browser-only state (`localStorage` with in-memory fallback) for inventory counts, restock cart items, dismissed/clearance alerts, and coverage-day settings, plus a `Reset Demo` action.
