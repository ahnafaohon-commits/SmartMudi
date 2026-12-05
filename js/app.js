/**
 * SmartMudi — Round 1 Interactive Frontend Controllers
 * Renders page views from sample data and browser state.
 */

(function () {
  const S = window.SmartMudiState;
  const D = window.SMARTMUDI_DATA;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusBadge(status) {
    if (status === "Critical") return '<span class="badge badge-critical">Critical</span>';
    if (status === "Low Stock") return '<span class="badge badge-warning">Low Stock</span>';
    return '<span class="badge badge-healthy">In Stock</span>';
  }

  function expiryBadge(expDays) {
    if (expDays <= 5) return '<span class="badge badge-critical">Exp in ' + Math.max(0, expDays) + 'd</span>';
    if (expDays <= 14) return '<span class="badge badge-warning">Exp in ' + expDays + 'd</span>';
    return '<span class="badge badge-neutral">' + expDays + 'd left</span>';
  }

  function renderSvgBarChart(rows, tooltipId) {
    const maxVal = Math.max.apply(
      null,
      rows.map(function (r) { return Math.max(r.salesBdt, r.restockBdt); })
    ) || 1;
    const width = 650;
    const height = 230;
    const padLeft = 64;
    const padBottom = 30;
    const chartH = height - padBottom - 20;
    const groupW = (width - padLeft - 20) / rows.length;

    let bars = "";
    let gridLines = "";
    for (let g = 0; g <= 4; g++) {
      const y = 20 + (chartH / 4) * g;
      const val = Math.round(maxVal * (1 - g / 4));
      gridLines += '<line x1="' + padLeft + '" y1="' + y + '" x2="' + (width - 10) + '" y2="' + y + '" stroke="#E5EDE4" stroke-dasharray="3,3"/>';
      gridLines += '<text x="' + (padLeft - 10) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10.5" fill="#778B7E">৳' + (val >= 1000 ? Math.round(val / 1000) + "k" : val) + "</text>";
    }

    rows.forEach(function (r, idx) {
      const gx = padLeft + idx * groupW + groupW * 0.16;
      const bw = Math.max(12, Math.min(26, groupW * 0.28));
      const salesH = Math.max(6, (r.salesBdt / maxVal) * chartH);
      const restockH = Math.max(6, (r.restockBdt / maxVal) * chartH);
      const salesY = 20 + chartH - salesH;
      const restockY = 20 + chartH - restockH;

      bars +=
        '<g class="chart-bar-group" data-label="' + escapeHtml(r.label) + '" data-sales="' + r.salesBdt + '" data-restock="' + r.restockBdt + '" data-orders="' + r.orders + '" style="cursor:pointer;">' +
          '<rect x="' + (gx - 4) + '" y="16" width="' + (bw * 2 + 14) + '" height="' + (chartH + 8) + '" fill="transparent"/>' +
          '<rect x="' + gx + '" y="' + salesY + '" width="' + bw + '" height="' + salesH + '" rx="6" fill="#0D4724"/>' +
          '<rect x="' + (gx + bw + 5) + '" y="' + restockY + '" width="' + bw + '" height="' + restockH + '" rx="6" fill="#7AD447"/>' +
          '<text x="' + (gx + bw + 2.5) + '" y="' + (height - 8) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#4D6255">' + escapeHtml(r.label) + "</text>" +
        "</g>";
    });

    const svgHtml =
      '<svg viewBox="0 0 ' + width + " " + height + '" width="100%" role="img" aria-label="Sample Sales vs Restock Chart">' +
        gridLines + bars +
      "</svg>";

    if (!tooltipId) return svgHtml;

    setTimeout(function () {
      const tooltip = document.getElementById(tooltipId);
      const wrap = tooltip ? tooltip.parentElement : null;
      if (!tooltip || !wrap) return;
      wrap.querySelectorAll(".chart-bar-group").forEach(function (group) {
        group.addEventListener("mouseenter", function (e) {
          const lbl = group.getAttribute("data-label");
          const sales = Number(group.getAttribute("data-sales"));
          const restock = Number(group.getAttribute("data-restock"));
          const orders = group.getAttribute("data-orders");
          tooltip.innerHTML =
            '<div style="font-weight:700;color:var(--forest-900);margin-bottom:4px;">' + escapeHtml(lbl) + ' (Sample)</div>' +
            '<div style="display:flex;justify-content:space-between;gap:12px;"><span><span class="legend-dot" style="background:var(--forest-800);"></span>Sales</span><strong>' + S.formatBdt(sales) + "</strong></div>" +
            '<div style="display:flex;justify-content:space-between;gap:12px;"><span><span class="legend-dot" style="background:var(--bright-400);"></span>Restock</span><strong>' + S.formatBdt(restock) + "</strong></div>" +
            '<div style="font-size:0.7rem;color:var(--text-muted);margin-top:3px;">' + orders + " sample bills</div>";
          const rect = wrap.getBoundingClientRect();
          const left = Math.min(rect.width - 170, Math.max(8, e.clientX - rect.left - 75));
          tooltip.style.left = left + "px";
          tooltip.style.top = "12px";
          tooltip.classList.add("visible");
        });
        group.addEventListener("mouseleave", function () {
          tooltip.classList.remove("visible");
        });
      });
    }, 0);

    return svgHtml;
  }

  function kpiCard(label, value, sub, variant, trendText, trendDanger, iconSvg) {
    return (
      '<div class="kpi-card">' +
        '<span class="kpi-icon-box ' + variant + '">' + iconSvg + "</span>" +
        '<span class="kpi-label">' + escapeHtml(label) + "</span>" +
        '<div class="kpi-value-row">' +
          '<span class="kpi-value">' + escapeHtml(value) + "</span>" +
          (trendText ? '<span class="trend-pill ' + (trendDanger ? "danger" : "") + '">' + escapeHtml(trendText) + "</span>" : "") +
        "</div>" +
        '<div class="kpi-sub">' + escapeHtml(sub) + "</div>" +
      "</div>"
    );
  }

  /* ========================================================================
     1. Overview Bento Dashboard
     ======================================================================== */
  function renderOverview() {
    const state = S.load();
    const totalInventoryVal = state.products.reduce(function (sum, p) {
      return sum + p.stock * p.retailPrice;
    }, 0);
    const totalSales7d = D.salesHistory7d.reduce(function (s, r) { return s + r.salesBdt; }, 0);
    const totalOrders7d = D.salesHistory7d.reduce(function (s, r) { return s + r.orders; }, 0);
    const criticalOrLow = state.products.filter(function (p) {
      const m = S.getProductMetrics(p, state.coverageDays);
      return m.stockStatus === "Critical" || m.stockStatus === "Low Stock";
    }).length;
    const healthyCount = state.products.length - criticalOrLow;
    const readinessPct = Math.round((healthyCount / Math.max(1, state.products.length)) * 100);
    const expSoonCount = state.products.filter(function (p) {
      return S.daysUntil(p.expiryDate) <= 14;
    }).length;

    const estMonthlySavings = state.products.reduce(function (sum, p) {
      const m = S.getProductMetrics(p, state.coverageDays);
      const diff = m.bestOffer ? Math.max(0, p.marketAvgWholesale - m.bestOffer.price) : 0;
      return sum + diff * Math.round(p.avgDailySales * 30);
    }, 0);

    const kpiEl = document.getElementById("overview-kpis");
    if (kpiEl) {
      kpiEl.innerHTML =
        kpiCard(
          "Sample Retail Stock",
          S.formatBdt(totalInventoryVal),
          state.products.length + " tracked grocery SKUs",
          "",
          "+14.2% est",
          false,
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>'
        ) +
        kpiCard(
          "7d Sample Bills",
          String(totalOrders7d),
          "Est. savings " + S.formatBdt(estMonthlySavings) + "/mo",
          "bright",
          "+8.6%",
          false,
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>'
        ) +
        kpiCard(
          "Stock & Expiry Risk",
          String(criticalOrLow + expSoonCount),
          criticalOrLow + " low stock · " + expSoonCount + " expiring",
          "danger",
          "Needs Action",
          true,
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
        );
    }

    const totalEl = document.getElementById("overview-sales-total");
    const avgEl = document.getElementById("overview-sales-avg");
    if (totalEl) totalEl.textContent = S.formatBdt(totalSales7d);
    if (avgEl) avgEl.textContent = S.formatBdt(totalSales7d / 7);

    const chartEl = document.getElementById("overview-chart");
    if (chartEl) {
      chartEl.innerHTML = renderSvgBarChart(D.salesHistory7d, "overview-chart-tooltip");
    }

    // Top Categories Overlapping Bubble Widget (matching Reference)
    const bubblesEl = document.getElementById("overview-bubbles");
    if (bubblesEl) {
      const catRev = {};
      state.products.forEach(function (p) {
        catRev[p.category] = (catRev[p.category] || 0) + p.avgDailySales * p.retailPrice * 7;
      });
      const top3 = Object.keys(catRev).sort(function (a, b) { return catRev[b] - catRev[a]; }).slice(0, 3);
      bubblesEl.innerHTML =
        '<div class="bubble-node" style="width:138px;height:138px;top:6px;left:calc(50% - 69px);background:var(--forest-800);color:#fff;z-index:2;">' +
          "<strong>" + S.formatBdt(catRev[top3[0]] || 0) + "</strong>" +
          "<span>" + escapeHtml(top3[0] || "Rice & Grains") + "</span>" +
        "</div>" +
        '<div class="bubble-node" style="width:108px;height:108px;bottom:8px;left:calc(50% - 102px);background:var(--bright-400);color:var(--forest-900);z-index:3;">' +
          "<strong>" + S.formatBdt(catRev[top3[1]] || 0) + "</strong>" +
          "<span>" + escapeHtml((top3[1] || "Cooking Oil").split(" ")[0]) + "</span>" +
        "</div>" +
        '<div class="bubble-node" style="width:94px;height:94px;bottom:14px;right:calc(50% - 96px);background:var(--bg-subtle);color:var(--forest-900);z-index:1;">' +
          "<strong>" + S.formatBdt(catRev[top3[2]] || 0) + "</strong>" +
          "<span>" + escapeHtml((top3[2] || "Spices").split(" ")[0]) + "</span>" +
        "</div>";
    }

    // Stock Readiness Segmented Semi-Circle Gauge (matching Reference)
    const gaugeEl = document.getElementById("overview-gauge");
    if (gaugeEl) {
      const segments = 16;
      const filled = Math.round((readinessPct / 100) * segments);
      let segPaths = "";
      const cx = 110;
      const cy = 104;
      const rOuter = 86;
      const rInner = 62;
      for (let i = 0; i < segments; i++) {
        const a1 = Math.PI + (i / segments) * Math.PI + 0.035;
        const a2 = Math.PI + ((i + 1) / segments) * Math.PI - 0.035;
        const x1o = cx + rOuter * Math.cos(a1);
        const y1o = cy + rOuter * Math.sin(a1);
        const x2o = cx + rOuter * Math.cos(a2);
        const y2o = cy + rOuter * Math.sin(a2);
        const x2i = cx + rInner * Math.cos(a2);
        const y2i = cy + rInner * Math.sin(a2);
        const x1i = cx + rInner * Math.cos(a1);
        const y1i = cy + rInner * Math.sin(a1);
        const color = i < filled ? "#4CB82B" : "#E6ECE5";
        segPaths += '<path d="M ' + x1o + " " + y1o + " A " + rOuter + " " + rOuter + " 0 0 1 " + x2o + " " + y2o + " L " + x2i + " " + y2i + " A " + rInner + " " + rInner + " 0 0 0 " + x1i + " " + y1i + ' Z" fill="' + color + '"/>';
      }
      gaugeEl.innerHTML =
        '<svg viewBox="0 0 220 122" width="220" height="122" aria-label="Stock readiness gauge">' +
          segPaths +
          '<text x="110" y="92" text-anchor="middle" font-size="24" font-weight="800" fill="#083018">' + readinessPct + '%</text>' +
          '<text x="110" y="112" text-anchor="middle" font-size="11" font-weight="600" fill="#4D6255">Shelf Ready (Sample)</text>' +
        "</svg>";
    }

    const gaugeStatsEl = document.getElementById("overview-gauge-stats");
    if (gaugeStatsEl) {
      gaugeStatsEl.innerHTML =
        '<div class="mini-stat-box"><span>Healthy SKUs</span><strong>' + healthyCount + " SKUs</strong></div>" +
        '<div class="mini-stat-box"><span>Needs Refill</span><strong style="color:var(--danger-600);">' + criticalOrLow + " SKUs</strong></div>";
    }

    // Inventory Valuation Legend Card
    const valEl = document.getElementById("overview-valuation");
    if (valEl) {
      const critCount = state.products.filter(function (p) { return S.getProductMetrics(p, state.coverageDays).stockStatus === "Critical"; }).length;
      const lowOnly = criticalOrLow - critCount;
      valEl.innerHTML =
        '<div class="valuation-item"><span class="valuation-item-left"><span class="legend-dot" style="background:var(--bright-500);"></span>In Stock</span><strong>' + healthyCount + "</strong></div>" +
        '<div class="valuation-item"><span class="valuation-item-left"><span class="legend-dot" style="background:var(--warning-600);"></span>Low Stock</span><strong>' + lowOnly + "</strong></div>" +
        '<div class="valuation-item"><span class="valuation-item-left"><span class="legend-dot" style="background:var(--danger-600);"></span>Critical</span><strong>' + critCount + "</strong></div>" +
        '<div class="valuation-item"><span class="valuation-item-left"><span class="legend-dot" style="background:var(--forest-800);"></span>Expiring &le;14d</span><strong>' + expSoonCount + "</strong></div>";
    }

    // Priority Smart Refill Table
    const radarItems = state.products
      .map(function (p) {
        return { product: p, metrics: S.getProductMetrics(p, state.coverageDays) };
      })
      .filter(function (x) { return x.metrics.recommendedQty > 0; })
      .sort(function (a, b) { return a.metrics.daysLeft - b.metrics.daysLeft; });

    const radarEl = document.getElementById("overview-radar-list");
    if (radarEl) {
      const topRows = radarItems.slice(0, 5);
      if (topRows.length === 0) {
        radarEl.innerHTML = '<tr><td colspan="5">All sample SKUs meet your current ' + state.coverageDays + '-day target coverage.</td></tr>';
      } else {
        radarEl.innerHTML = topRows.map(function (row) {
          const p = row.product;
          const m = row.metrics;
          return (
            "<tr>" +
              '<td><div class="product-cell-name">' + escapeHtml(p.name) + '</div><div class="product-cell-meta">' + escapeHtml(p.category) + "</div></td>" +
              "<td>" + p.stock + " " + escapeHtml(p.unit) + " " + statusBadge(m.stockStatus) + "</td>" +
              "<td><strong>+" + m.recommendedQty + " " + escapeHtml(p.unit) + "</strong></td>" +
              "<td>" + (m.bestOffer ? escapeHtml(m.bestOffer.supplier.name) + '<div class="product-cell-meta">' + S.formatBdt(m.bestOffer.price) + " / " + escapeHtml(p.unit) + " (sample)</div>" : "-") + "</td>" +
              '<td><button class="btn btn-bright btn-sm" data-add-radar="' + p.id + '">+ Add</button></td>' +
            "</tr>"
          );
        }).join("");

        radarEl.querySelectorAll("[data-add-radar]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const pid = btn.getAttribute("data-add-radar");
            const item = radarItems.find(function (x) { return x.product.id === pid; });
            if (item && item.metrics.bestOffer) {
              S.addToCart(pid, item.metrics.bestOffer.supplier.id, item.metrics.recommendedQty);
              window.SmartMudiLayout.showToast("Added " + item.metrics.recommendedQty + "x " + item.product.name + " to Restock Cart.");
            }
          });
        });
      }
    }
  }

  /* ========================================================================
     2. Smart Refill Radar (Signature Feature)
     ======================================================================== */
  let radarFilter = "all";

  function getSupplierQuotesForProduct(product, recommendedQty) {
    return D.suppliers.map(function (sup) {
      const price = product.supplierPrices[sup.id] || product.marketAvgWholesale;
      const orderQty = Math.max(recommendedQty, sup.minOrderQty || 1);
      const lineTotal = price * orderQty;
      const meetsMoqQty = recommendedQty >= (sup.minOrderQty || 1);
      const meetsMoqBdt = (recommendedQty * price) >= sup.minOrderBdt;
      return {
        supplier: sup,
        price: price,
        orderQty: orderQty,
        lineTotal: lineTotal,
        meetsMoqQty: meetsMoqQty,
        meetsMoqBdt: meetsMoqBdt
      };
    }).sort(function (a, b) {
      return a.price - b.price;
    });
  }

  function openRadarSupplierModal(product, metrics) {
    const modal = document.getElementById("radar-supplier-modal");
    const titleEl = document.getElementById("radar-sup-modal-title");
    const bodyEl = document.getElementById("radar-sup-modal-body");
    if (!modal || !titleEl || !bodyEl) return;

    const quotes = getSupplierQuotesForProduct(product, Math.max(1, metrics.recommendedQty));
    const bestPrice = quotes[0]?.price || 0;
    titleEl.textContent = "Sample Supplier Comparison — " + product.name;

    bodyEl.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">' +
        '<span class="badge badge-warning">Illustrative Sample Quotes — Not Live Prices</span>' +
        '<span style="font-size:0.82rem;color:var(--text-secondary);">Recommended Qty: <strong>' + metrics.recommendedQty + " " + escapeHtml(product.unit) + "</strong> · Sample Market Avg: " + S.formatBdt(product.marketAvgWholesale) + "</span>" +
      "</div>" +
      '<div class="radar-sup-compare-list">' +
        quotes.map(function (q, idx) {
          const isBest = q.price === bestPrice;
          const minQty = q.supplier.minOrderQty || 1;
          const draftQty = Math.max(metrics.recommendedQty || minQty, minQty);
          return (
            '<div class="radar-sup-compare-row ' + (isBest ? "best" : "") + '">' +
              "<div>" +
                '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                  '<strong style="color:var(--forest-900);">' + escapeHtml(q.supplier.name) + "</strong>" +
                  (idx === 0 ? '<span class="badge badge-bright">Lowest Sample Price</span>' : "") +
                "</div>" +
                '<div style="font-size:0.78rem;color:var(--text-secondary);margin-top:3px;">' +
                  "Unit: <strong>" + S.formatBdt(q.price) + "/" + escapeHtml(product.unit) + "</strong> · " +
                  "Sample MOQ: <strong>" + minQty + " " + escapeHtml(product.unit) + "</strong> (Min order " + S.formatBdt(q.supplier.minOrderBdt) + ") · " +
                  "ETA: " + escapeHtml(q.supplier.deliveryEta) +
                "</div>" +
              "</div>" +
              '<div style="display:flex;align-items:center;gap:10px;">' +
                '<div style="text-align:right;">' +
                  '<div style="font-size:0.72rem;color:var(--text-muted);">Est. for ' + draftQty + " " + escapeHtml(product.unit) + "</div>" +
                  '<strong style="color:var(--forest-900);">' + S.formatBdt(draftQty * q.price) + "</strong>" +
                "</div>" +
                '<button type="button" class="btn ' + (isBest ? "btn-bright" : "btn-outline") + ' btn-sm" data-modal-add-sup="' + q.supplier.id + '" data-modal-qty="' + draftQty + '">Add to Draft</button>' +
              "</div>" +
            "</div>"
          );
        }).join("") +
      "</div>";

    bodyEl.querySelectorAll("[data-modal-add-sup]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const supId = btn.getAttribute("data-modal-add-sup");
        const qty = Number(btn.getAttribute("data-modal-qty")) || 1;
        S.addToCart(product.id, supId, qty);
        modal.classList.remove("open");
        window.SmartMudiLayout.showToast("Added " + qty + "x " + product.name + " to draft restocking orders.");
      });
    });

    modal.classList.add("open");
  }

  function renderRadar() {
    const state = S.load();
    const slider = document.getElementById("coverage-slider");
    const sliderVal = document.getElementById("coverage-days-value");
    if (slider && sliderVal) {
      slider.value = state.coverageDays;
      sliderVal.textContent = state.coverageDays + " days";
    }

    const searchVal = (document.getElementById("radar-search")?.value || "").toLowerCase().trim();
    const catVal = document.getElementById("radar-category")?.value || "all";

    const computed = state.products.map(function (p) {
      return { product: p, metrics: S.getProductMetrics(p, state.coverageDays) };
    });

    const urgentEligible = computed.filter(function (row) {
      return (row.metrics.stockStatus === "Critical" || row.metrics.stockStatus === "Low Stock") && row.metrics.recommendedQty > 0 && row.metrics.bestOffer;
    });

    const queueAllBtn = document.getElementById("queue-all-urgent-btn");
    if (queueAllBtn) {
      queueAllBtn.textContent = "Queue All Urgent (" + urgentEligible.length + ")";
      queueAllBtn.disabled = urgentEligible.length === 0;
    }

    const filtered = computed.filter(function (row) {
      if (radarFilter === "urgent" && row.metrics.stockStatus !== "Critical" && row.metrics.stockStatus !== "Low Stock") return false;
      if (radarFilter === "needs-refill" && row.metrics.recommendedQty <= 0) return false;
      if (catVal !== "all" && row.product.category !== catVal) return false;
      if (searchVal && !row.product.name.toLowerCase().includes(searchVal) && !row.product.category.toLowerCase().includes(searchVal)) return false;
      return true;
    }).sort(function (a, b) {
      return a.metrics.daysLeft - b.metrics.daysLeft;
    });

    const totalCost = filtered.reduce(function (sum, r) { return sum + r.metrics.estRefillCost; }, 0);
    const summaryEl = document.getElementById("radar-summary-text");
    if (summaryEl) {
      const needCount = filtered.filter(function (r) { return r.metrics.recommendedQty > 0; }).length;
      summaryEl.innerHTML =
        "Showing <strong>" + filtered.length + "</strong> SKU(s) (" + needCount + " needing refill for " + state.coverageDays + "-day coverage) · " +
        "Est. illustrative cost: <strong>" + S.formatBdt(totalCost) + "</strong>";
    }

    const tbody = document.getElementById("radar-table-body");
    const mobileContainer = document.getElementById("radar-mobile-cards");
    if (!tbody || !mobileContainer) return;

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:26px;">No sample products match your selected filters.</td></tr>';
      mobileContainer.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:20px;font-size:0.86rem;">No sample products match your selected filters.</div>';
      return;
    }

    tbody.innerHTML = filtered.map(function (row) {
      const p = row.product;
      const m = row.metrics;
      const best = m.bestOffer;
      const minQty = best ? (best.supplier.minOrderQty || 1) : 1;
      return (
        "<tr>" +
          '<td><div class="product-cell-name">' + escapeHtml(p.name) + '</div><div class="product-cell-meta">' + escapeHtml(p.category) + "</div></td>" +
          "<td><strong>" + p.stock + "</strong> " + escapeHtml(p.unit) + " " + statusBadge(m.stockStatus) + "</td>" +
          "<td>" + p.avgDailySales + " " + escapeHtml(p.unit) + "/day</td>" +
          "<td><strong>" + m.daysLeft + " days</strong></td>" +
          '<td><span class="badge badge-bright">+' + m.recommendedQty + " " + escapeHtml(p.unit) + "</span></td>" +
          "<td>" +
            (best
              ? "<strong>" + escapeHtml(best.supplier.name) + "</strong>" +
                '<div class="product-cell-meta">' + S.formatBdt(best.price) + "/" + escapeHtml(p.unit) + " (sample) · MOQ: " + minQty + " " + escapeHtml(p.unit) + " / " + S.formatBdt(best.supplier.minOrderBdt) + "</div>"
              : "-") +
          "</td>" +
          "<td><strong>" + S.formatBdt(m.estRefillCost) + "</strong></td>" +
          "<td>" +
            '<div class="toolbar-group" style="gap:6px;">' +
              '<button type="button" class="btn btn-outline btn-sm" data-compare-sup="' + p.id + '">Compare</button>' +
              (m.recommendedQty > 0 && best
                ? '<button type="button" class="btn btn-bright btn-sm" data-queue-refill="' + p.id + '">Add to Draft</button>'
                : '<span class="badge badge-neutral">Sufficient</span>') +
            "</div>" +
          "</td>" +
        "</tr>"
      );
    }).join("");

    mobileContainer.innerHTML = filtered.map(function (row) {
      const p = row.product;
      const m = row.metrics;
      const best = m.bestOffer;
      const minQty = best ? (best.supplier.minOrderQty || 1) : 1;
      return (
        '<article class="radar-mobile-card">' +
          '<div class="radar-mobile-card-top">' +
            '<div><div class="product-cell-name">' + escapeHtml(p.name) + '</div><div class="product-cell-meta">' + escapeHtml(p.category) + "</div></div>" +
            statusBadge(m.stockStatus) +
          "</div>" +
          '<div class="radar-mobile-metrics">' +
            '<div class="radar-mobile-metric"><span>Sample Stock</span><strong>' + p.stock + " " + escapeHtml(p.unit) + "</strong></div>" +
            '<div class="radar-mobile-metric"><span>Days Left</span><strong>' + m.daysLeft + " days</strong></div>" +
            '<div class="radar-mobile-metric"><span>Refill Qty</span><strong style="color:var(--bright-600);">+' + m.recommendedQty + " " + escapeHtml(p.unit) + "</strong></div>" +
          "</div>" +
          (best
            ? '<div class="radar-mobile-supplier">' +
                '<div><strong>Best Sample Supplier:</strong> ' + escapeHtml(best.supplier.name) + "</div>" +
                '<div>Sample Price: <strong>' + S.formatBdt(best.price) + "/" + escapeHtml(p.unit) + "</strong> · Sample MOQ: <strong>" + minQty + " " + escapeHtml(p.unit) + "</strong> (Min " + S.formatBdt(best.supplier.minOrderBdt) + ")</div>" +
                '<div>Est. Cost (Illustrative): <strong>' + S.formatBdt(m.estRefillCost) + "</strong></div>" +
              "</div>"
            : "") +
          '<div class="radar-mobile-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-compare-sup="' + p.id + '">Compare Suppliers</button>' +
            (m.recommendedQty > 0 && best
              ? '<button type="button" class="btn btn-bright btn-sm" data-queue-refill="' + p.id + '">Add +' + m.recommendedQty + " to Draft</button>"
              : '<span class="badge badge-neutral">Stock Sufficient</span>') +
          "</div>" +
        "</article>"
      );
    }).join("");

    document.querySelectorAll("[data-queue-refill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pid = btn.getAttribute("data-queue-refill");
        const found = computed.find(function (r) { return r.product.id === pid; });
        if (found && found.metrics.bestOffer && found.metrics.recommendedQty > 0) {
          S.addToCart(pid, found.metrics.bestOffer.supplier.id, found.metrics.recommendedQty);
          window.SmartMudiLayout.showToast("Added " + found.metrics.recommendedQty + "x " + found.product.name + " to draft restocking orders.");
        }
      });
    });

    document.querySelectorAll("[data-compare-sup]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pid = btn.getAttribute("data-compare-sup");
        const found = computed.find(function (r) { return r.product.id === pid; });
        if (found) openRadarSupplierModal(found.product, found.metrics);
      });
    });
  }

  function initRadarControls() {
    const slider = document.getElementById("coverage-slider");
    if (slider) {
      const onSliderChange = function () {
        S.setCoverageDays(Number(slider.value));
      };
      slider.addEventListener("input", onSliderChange);
      slider.addEventListener("change", onSliderChange);
    }

    document.querySelectorAll("[data-radar-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        radarFilter = btn.getAttribute("data-radar-filter");
        document.querySelectorAll("[data-radar-filter]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderRadar();
      });
    });

    const radarSearch = document.getElementById("radar-search");
    const radarCat = document.getElementById("radar-category");
    if (radarSearch) radarSearch.addEventListener("input", renderRadar);
    if (radarCat) radarCat.addEventListener("change", renderRadar);

    document.querySelectorAll("[data-close-radar-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.getElementById("radar-supplier-modal")?.classList.remove("open");
      });
    });

    const queueAllBtn = document.getElementById("queue-all-urgent-btn");
    if (queueAllBtn) {
      queueAllBtn.addEventListener("click", function () {
        const state = S.load();
        let addedSkus = 0;
        let addedUnits = 0;
        state.products.forEach(function (p) {
          const m = S.getProductMetrics(p, state.coverageDays);
          if ((m.stockStatus === "Critical" || m.stockStatus === "Low Stock") && m.recommendedQty > 0 && m.bestOffer) {
            S.addToCart(p.id, m.bestOffer.supplier.id, m.recommendedQty);
            addedSkus++;
            addedUnits += m.recommendedQty;
          }
        });
        window.SmartMudiLayout.showToast(
          addedSkus > 0
            ? "Added " + addedSkus + " urgent SKUs (" + addedUnits + " units) to Draft Restocking Orders."
            : "No eligible urgent products for the current coverage window."
        );
      });
    }
  }

  /* ========================================================================
     3. Inventory Management
     ======================================================================== */
  function renderInventory() {
    const state = S.load();
    const searchVal = (document.getElementById("inv-search")?.value || "").toLowerCase().trim();
    const catVal = document.getElementById("inv-category")?.value || "all";
    const statusVal = document.getElementById("inv-status")?.value || "all";

    const filtered = state.products.filter(function (p) {
      const m = S.getProductMetrics(p, state.coverageDays);
      if (searchVal && !p.name.toLowerCase().includes(searchVal) && !p.category.toLowerCase().includes(searchVal)) return false;
      if (catVal !== "all" && p.category !== catVal) return false;
      if (statusVal !== "all" && m.stockStatus !== statusVal) return false;
      return true;
    });

    const tbody = document.getElementById("inventory-table-body");
    if (!tbody) return;
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:26px;">No matching sample products found.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (p) {
      const m = S.getProductMetrics(p, state.coverageDays);
      const isClearance = state.clearanceIds.includes(p.id);
      return (
        "<tr>" +
          '<td><div class="product-cell-name">' + escapeHtml(p.name) + (isClearance ? ' <span class="badge badge-warning">Clearance</span>' : "") + '</div><div class="product-cell-meta">Reorder point: ' + p.reorderPoint + " " + escapeHtml(p.unit) + "</div></td>" +
          "<td>" + escapeHtml(p.category) + "</td>" +
          "<td><strong>" + p.stock + "</strong> " + escapeHtml(p.unit) + "</td>" +
          "<td>" + statusBadge(m.stockStatus) + "</td>" +
          "<td>" + S.formatBdt(p.retailPrice) + "</td>" +
          "<td>" + escapeHtml(p.expiryDate) + " " + expiryBadge(m.expDays) + "</td>" +
          "<td>" +
            '<div class="toolbar-group" style="gap:6px;">' +
              '<button class="btn btn-outline btn-sm" data-stock-delta="-1" data-pid="' + p.id + '" title="Simulate 1 unit sold">Sale -1</button>' +
              '<button class="btn btn-bright btn-sm" data-stock-delta="5" data-pid="' + p.id + '" title="Add 5 units to shelf">+5 Stock</button>' +
            "</div>" +
          "</td>" +
        "</tr>"
      );
    }).join("");

    tbody.querySelectorAll("[data-stock-delta]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pid = btn.getAttribute("data-pid");
        const delta = Number(btn.getAttribute("data-stock-delta"));
        S.adjustStock(pid, delta);
        window.SmartMudiLayout.showToast(delta < 0 ? "Recorded 1 sample unit sale." : "Added +" + delta + " units to sample shelf.");
      });
    });
  }

  function initInventoryControls() {
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get("q");
    const invSearchEl = document.getElementById("inv-search");
    if (initialQ && invSearchEl) {
      invSearchEl.value = initialQ;
    }

    ["inv-search", "inv-category", "inv-status"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener(id === "inv-search" ? "input" : "change", renderInventory);
    });

    const modal = document.getElementById("add-product-modal");
    const openBtn = document.getElementById("open-add-product-btn");
    const closeBtns = document.querySelectorAll("[data-close-modal]");
    const form = document.getElementById("add-product-form");

    if (openBtn && modal) {
      openBtn.addEventListener("click", function () { modal.classList.add("open"); });
    }
    closeBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        if (modal) modal.classList.remove("open");
      });
    });
    if (form && modal) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("new-prod-name").value.trim();
        const category = document.getElementById("new-prod-cat").value;
        const unit = document.getElementById("new-prod-unit").value.trim() || "pack";
        const stock = Math.max(0, Number(document.getElementById("new-prod-stock").value) || 0);
        const reorder = Math.max(1, Number(document.getElementById("new-prod-reorder").value) || 5);
        const retail = Math.max(1, Number(document.getElementById("new-prod-price").value) || 50);
        const expiry = document.getElementById("new-prod-expiry").value || "2027-06-01";
        if (!name) return;

        const baseWholesale = Math.max(10, Math.round(retail * 0.88));
        S.addProduct({
          id: "sku-" + Date.now(),
          name: name,
          category: category,
          unit: unit,
          stock: stock,
          reorderPoint: reorder,
          avgDailySales: 1.5,
          retailPrice: retail,
          marketAvgWholesale: baseWholesale + 4,
          expiryDate: expiry,
          supplierPrices: {
            "sup-moulvibazar": baseWholesale,
            "sup-karwan": baseWholesale + 2,
            "sup-mirpur": baseWholesale + 4,
            "sup-direct": baseWholesale + 1
          }
        });
        form.reset();
        modal.classList.remove("open");
        window.SmartMudiLayout.showToast("Added sample SKU: " + name);
      });
    }
  }

  /* ========================================================================
     4. Supplier Price Comparison
     ======================================================================== */
  function renderSuppliers() {
    const state = S.load();
    const selectEl = document.getElementById("supplier-product-select");
    if (!selectEl) return;

    if (selectEl.options.length === 0) {
      selectEl.innerHTML = state.products.map(function (p) {
        return '<option value="' + p.id + '">' + escapeHtml(p.name) + " (" + escapeHtml(p.unit) + ")</option>";
      }).join("");
    }

    const selectedId = selectEl.value || state.products[0]?.id;
    const product = state.products.find(function (p) { return p.id === selectedId; }) || state.products[0];
    if (!product) return;

    const best = S.getBestSupplierForProduct(product);
    const grid = document.getElementById("supplier-cards-grid");
    if (!grid) return;

    grid.innerHTML = D.suppliers.map(function (sup) {
      const price = product.supplierPrices[sup.id] || product.marketAvgWholesale;
      const isBest = best && best.supplier.id === sup.id;
      const savings = Math.max(0, product.marketAvgWholesale - price);
      return (
        '<div class="supplier-card ' + (isBest ? "best" : "") + '">' +
          (isBest ? '<span class="supplier-best-ribbon">Lowest Listed Sample Price</span>' : '<span class="badge badge-neutral" style="margin-bottom:10px;">Sample Option</span>') +
          '<h4 style="margin:0 0 4px;font-size:1rem;color:var(--forest-900);">' + escapeHtml(sup.name) + "</h4>" +
          '<div style="font-size:0.78rem;color:var(--text-muted);">' + escapeHtml(sup.badge) + "</div>" +
          '<div class="supplier-price">' + S.formatBdt(price) + ' <span style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">/ ' + escapeHtml(product.unit) + "</span></div>" +
          '<div style="font-size:0.78rem;color:var(--success-600);font-weight:600;">' +
            (savings > 0 ? "Est. " + S.formatBdt(savings) + " below sample avg (" + S.formatBdt(product.marketAvgWholesale) + ")" : "Matches sample market avg") +
          "</div>" +
          '<ul class="supplier-meta-list">' +
            "<li><span>Est. Delivery</span><strong>" + escapeHtml(sup.deliveryEta) + "</strong></li>" +
            "<li><span>Min Order</span><strong>" + S.formatBdt(sup.minOrderBdt) + "</strong></li>" +
            "<li><span>Payment</span><strong>" + escapeHtml(sup.paymentTerms) + "</strong></li>" +
          "</ul>" +
          '<button class="btn ' + (isBest ? "btn-bright" : "btn-outline") + ' btn-sm" style="width:100%;" data-sup-add="' + sup.id + '">Add 10 ' + escapeHtml(product.unit) + " to Restock Cart</button>" +
        "</div>"
      );
    }).join("");

    grid.querySelectorAll("[data-sup-add]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const supId = btn.getAttribute("data-sup-add");
        S.addToCart(product.id, supId, 10);
        window.SmartMudiLayout.showToast("Added 10x " + product.name + " to Restock Cart.");
      });
    });

    const summaryBody = document.getElementById("supplier-matrix-body");
    if (summaryBody) {
      summaryBody.innerHTML = state.products.slice(0, 8).map(function (p) {
        const b = S.getBestSupplierForProduct(p);
        const savePerUnit = b ? Math.max(0, p.marketAvgWholesale - b.price) : 0;
        return (
          "<tr>" +
            '<td><strong>' + escapeHtml(p.name) + "</strong></td>" +
            "<td>" + S.formatBdt(p.marketAvgWholesale) + "</td>" +
            "<td>" + (b ? "<strong>" + S.formatBdt(b.price) + "</strong> (" + escapeHtml(b.supplier.name) + ")" : "-") + "</td>" +
            '<td><span class="badge badge-bright">' + S.formatBdt(savePerUnit) + " / " + escapeHtml(p.unit) + "</span></td>" +
          "</tr>"
        );
      }).join("");
    }
  }

  function initSuppliersControls() {
    const selectEl = document.getElementById("supplier-product-select");
    if (selectEl) selectEl.addEventListener("change", renderSuppliers);
  }

  /* ========================================================================
     5. Stock & Expiry Alerts
     ======================================================================== */
  let alertTab = "all";

  function renderAlerts() {
    const state = S.load();
    const allAlerts = S.getActiveAlerts(state);
    const filtered = allAlerts.filter(function (a) {
      if (alertTab === "low-stock") return a.type === "low-stock";
      if (alertTab === "expiry") return a.type === "expiry";
      return true;
    });

    const countEl = document.getElementById("alerts-summary-pill");
    if (countEl) {
      countEl.textContent = allAlerts.length + " Active Alert" + (allAlerts.length === 1 ? "" : "s");
    }

    const container = document.getElementById("alerts-feed");
    if (!container) return;

    if (filtered.length === 0) {
      container.innerHTML = '<div class="card"><div class="card-body" style="text-align:center;color:var(--text-muted);">No alerts in this category. Click "Reset" in the top bar anytime to restore sample alerts.</div></div>';
      return;
    }

    container.innerHTML = filtered.map(function (a) {
      const isClearance = state.clearanceIds.includes(a.product.id);
      return (
        '<div class="alert-item ' + (a.severity === "critical" ? "critical" : "") + '">' +
          "<div>" +
            '<div class="alert-item-title">' +
              (a.severity === "critical" ? '<span class="badge badge-critical">Urgent</span>' : '<span class="badge badge-warning">Attention</span>') +
              '<span class="badge badge-neutral">' + (a.type === "expiry" ? "Expiry Alert" : "Low Stock Alert") + "</span>" +
              (isClearance ? '<span class="badge badge-forest">Marked for Clearance</span>' : "") +
              "<span>" + escapeHtml(a.title) + "</span>" +
            "</div>" +
            '<div class="alert-item-desc">' + escapeHtml(a.description) + "</div>" +
          "</div>" +
          '<div class="toolbar-group">' +
            (a.type === "low-stock" && a.metrics.bestOffer
              ? '<button class="btn btn-bright btn-sm" data-alert-refill="' + a.product.id + '">Queue Refill (+' + Math.max(5, a.metrics.recommendedQty) + ")</button>"
              : '<button class="btn btn-outline btn-sm" data-alert-clearance="' + a.product.id + '">' + (isClearance ? "Clearance Active" : "Mark 15% Clearance") + "</button>") +
            '<button class="btn btn-ghost btn-sm" data-alert-dismiss="' + a.id + '">Dismiss</button>' +
          "</div>" +
        "</div>"
      );
    }).join("");

    container.querySelectorAll("[data-alert-refill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pid = btn.getAttribute("data-alert-refill");
        const prod = state.products.find(function (p) { return p.id === pid; });
        if (!prod) return;
        const m = S.getProductMetrics(prod, state.coverageDays);
        if (m.bestOffer) {
          const qty = Math.max(5, m.recommendedQty);
          S.addToCart(pid, m.bestOffer.supplier.id, qty);
          window.SmartMudiLayout.showToast("Queued " + qty + "x " + prod.name + " in Digital Restocking.");
        }
      });
    });

    container.querySelectorAll("[data-alert-clearance]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pid = btn.getAttribute("data-alert-clearance");
        S.toggleClearance(pid);
        window.SmartMudiLayout.showToast("Updated clearance discount flag on batch.");
      });
    });

    container.querySelectorAll("[data-alert-dismiss]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        S.dismissAlert(btn.getAttribute("data-alert-dismiss"));
        window.SmartMudiLayout.showToast("Alert dismissed in prototype session.");
      });
    });
  }

  function initAlertsControls() {
    document.querySelectorAll("[data-alert-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        alertTab = btn.getAttribute("data-alert-tab");
        document.querySelectorAll("[data-alert-tab]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderAlerts();
      });
    });
  }

  /* ========================================================================
     6. Sales Analytics
     ======================================================================== */
  let analyticsPeriod = "7d";

  function renderAnalytics() {
    const state = S.load();
    const series = analyticsPeriod === "30d" ? D.salesHistory30d : D.salesHistory7d;
    const totalSales = series.reduce(function (s, r) { return s + r.salesBdt; }, 0);
    const totalRestock = series.reduce(function (s, r) { return s + r.restockBdt; }, 0);
    const totalOrders = series.reduce(function (s, r) { return s + r.orders; }, 0);
    const estMarginPct = 14.8;

    const kpiEl = document.getElementById("analytics-kpis");
    if (kpiEl) {
      kpiEl.innerHTML =
        kpiCard("Sample Gross Sales", S.formatBdt(totalSales), analyticsPeriod === "30d" ? "Last 30 days (sample)" : "Last 7 days (sample)", "", "+11.4%", false, '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>') +
        kpiCard("Sample Restock Spend", S.formatBdt(totalRestock), "Wholesale purchases (sample)", "bright", "-4.2% cost", false, '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>') +
        kpiCard("Customer Bills", totalOrders + " bills", "Avg basket ~" + S.formatBdt(totalSales / Math.max(1, totalOrders)), "", "+6.8%", false, '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/></svg>') +
        kpiCard("Est. Gross Margin", estMarginPct + "%", "Sample FMCG blended margin", "bright", "Steady", false, '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16 8l-8 8"/></svg>');
    }

    const chartEl = document.getElementById("analytics-chart");
    if (chartEl) chartEl.innerHTML = renderSvgBarChart(series);

    const catTotals = {};
    let grandCat = 0;
    state.products.forEach(function (p) {
      const rev = p.avgDailySales * p.retailPrice * (analyticsPeriod === "30d" ? 30 : 7);
      catTotals[p.category] = (catTotals[p.category] || 0) + rev;
      grandCat += rev;
    });

    const catEl = document.getElementById("analytics-categories");
    if (catEl) {
      const sortedCats = Object.keys(catTotals).sort(function (a, b) { return catTotals[b] - catTotals[a]; });
      catEl.innerHTML = sortedCats.map(function (cat) {
        const pct = Math.round((catTotals[cat] / Math.max(1, grandCat)) * 100);
        return (
          '<div class="bar-row">' +
            '<div class="bar-row-top"><span>' + escapeHtml(cat) + "</span><span>" + S.formatBdt(catTotals[cat]) + " (" + pct + "%)</span></div>" +
            '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
          "</div>"
        );
      }).join("");
    }

    const topBody = document.getElementById("analytics-top-products");
    if (topBody) {
      const topSkus = state.products.slice().sort(function (a, b) {
        return (b.avgDailySales * b.retailPrice) - (a.avgDailySales * a.retailPrice);
      }).slice(0, 6);
      const mult = analyticsPeriod === "30d" ? 30 : 7;
      topBody.innerHTML = topSkus.map(function (p) {
        const units = Math.round(p.avgDailySales * mult);
        const rev = units * p.retailPrice;
        return (
          "<tr>" +
            '<td><strong>' + escapeHtml(p.name) + "</strong></td>" +
            "<td>" + escapeHtml(p.category) + "</td>" +
            "<td>" + units + " " + escapeHtml(p.unit) + "</td>" +
            "<td><strong>" + S.formatBdt(rev) + "</strong></td>" +
          "</tr>"
        );
      }).join("");
    }
  }

  function initAnalyticsControls() {
    document.querySelectorAll("[data-period]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        analyticsPeriod = btn.getAttribute("data-period");
        document.querySelectorAll("[data-period]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderAnalytics();
      });
    });
  }

  /* ========================================================================
     7. Digital Restocking (PO Draft Simulation)
     ======================================================================== */
  function renderRestock() {
    const state = S.load();
    const container = document.getElementById("restock-cart-container");
    const summaryEl = document.getElementById("restock-summary-box");
    if (!container || !summaryEl) return;

    if (state.cart.length === 0) {
      container.innerHTML =
        '<div class="card"><div class="card-body" style="text-align:center;padding:36px;">' +
          '<h3 style="margin:0 0 6px;color:var(--forest-900);">Your Restock Draft Cart is Empty</h3>' +
          '<p style="color:var(--text-muted);margin:0 0 16px;">Add recommended items from Smart Refill Radar or Supplier Prices.</p>' +
          '<a href="refill-radar.html" class="btn btn-bright">Open Smart Refill Radar</a>' +
        "</div></div>";
      summaryEl.innerHTML = "<p style='margin:0;color:var(--text-muted);'>No items queued.</p>";
      return;
    }

    const groups = {};
    let grandTotal = 0;
    let totalUnits = 0;

    state.cart.forEach(function (item, idx) {
      const prod = state.products.find(function (p) { return p.id === item.productId; });
      const sup = D.suppliers.find(function (s) { return s.id === item.supplierId; });
      if (!prod || !sup) return;
      const unitPrice = prod.supplierPrices[sup.id] || prod.marketAvgWholesale;
      const lineTotal = unitPrice * item.qty;
      grandTotal += lineTotal;
      totalUnits += item.qty;

      if (!groups[sup.id]) groups[sup.id] = { supplier: sup, lines: [], subtotal: 0 };
      groups[sup.id].lines.push({ index: idx, prod: prod, qty: item.qty, unitPrice: unitPrice, lineTotal: lineTotal });
      groups[sup.id].subtotal += lineTotal;
    });

    container.innerHTML = Object.keys(groups).map(function (supId) {
      const g = groups[supId];
      const belowMoq = g.subtotal < g.supplier.minOrderBdt;
      return (
        '<div class="card" style="margin-bottom:16px;">' +
          '<div class="card-header with-border">' +
            '<div class="card-title-wrap">' +
              "<h3>" + escapeHtml(g.supplier.name) + "</h3>" +
              "<p>Est. Delivery: " + escapeHtml(g.supplier.deliveryEta) + " · Sample Min Order: " + S.formatBdt(g.supplier.minOrderBdt) + "</p>" +
            "</div>" +
            (belowMoq
              ? '<span class="badge badge-warning">Below Sample Min Order</span>'
              : '<span class="badge badge-healthy">Meets Sample Min Order</span>') +
          "</div>" +
          '<div class="table-wrap"><table><thead><tr><th>Product</th><th>Sample Unit Price</th><th>Qty</th><th>Line Total</th><th></th></tr></thead><tbody>' +
            g.lines.map(function (line) {
              return (
                "<tr>" +
                  '<td><strong>' + escapeHtml(line.prod.name) + '</strong><div class="product-cell-meta">' + escapeHtml(line.prod.category) + "</div></td>" +
                  "<td>" + S.formatBdt(line.unitPrice) + " / " + escapeHtml(line.prod.unit) + "</td>" +
                  "<td>" +
                    '<div class="qty-stepper">' +
                      '<button type="button" data-cart-dec="' + line.index + '">-</button>' +
                      "<span>" + line.qty + "</span>" +
                      '<button type="button" data-cart-inc="' + line.index + '">+</button>' +
                    "</div>" +
                  "</td>" +
                  "<td><strong>" + S.formatBdt(line.lineTotal) + "</strong></td>" +
                  '<td><button type="button" class="btn btn-ghost btn-sm" data-cart-rm="' + line.index + '">Remove</button></td>' +
                "</tr>"
              );
            }).join("") +
          "</tbody></table></div>" +
          '<div style="padding:12px 20px;background:var(--bg-canvas);border-top:1px solid var(--border-light);display:flex;justify-content:space-between;font-size:0.88rem;">' +
            "<span>Supplier Subtotal (Illustrative)</span><strong>" + S.formatBdt(g.subtotal) + "</strong>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    container.querySelectorAll("[data-cart-dec]").forEach(function (b) {
      b.addEventListener("click", function () { S.updateCartQty(Number(b.getAttribute("data-cart-dec")), -1); });
    });
    container.querySelectorAll("[data-cart-inc]").forEach(function (b) {
      b.addEventListener("click", function () { S.updateCartQty(Number(b.getAttribute("data-cart-inc")), 1); });
    });
    container.querySelectorAll("[data-cart-rm]").forEach(function (b) {
      b.addEventListener("click", function () { S.removeFromCart(Number(b.getAttribute("data-cart-rm"))); });
    });

    summaryEl.innerHTML =
      '<div style="display:flex;flex-direction:column;gap:10px;font-size:0.9rem;">' +
        '<div style="display:flex;justify-content:space-between;"><span>Suppliers Selected</span><strong>' + Object.keys(groups).length + "</strong></div>" +
        '<div style="display:flex;justify-content:space-between;"><span>Total Units Queued</span><strong>' + totalUnits + " units</strong></div>" +
        '<div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border-light);font-size:1.05rem;"><span>Est. Total (BDT)</span><strong style="color:var(--forest-800);">' + S.formatBdt(grandTotal) + "</strong></div>" +
        '<p style="font-size:0.76rem;color:var(--text-muted);margin:4px 0 8px;">Round 1 UI Simulation: Clicking below previews a sample Purchase Order draft locally without transmitting any live order.</p>' +
        '<button class="btn btn-bright" id="simulate-po-btn">Generate Prototype Order Draft</button>' +
        '<button class="btn btn-danger-outline btn-sm" id="clear-cart-btn">Clear Restock Cart</button>' +
      "</div>";

    document.getElementById("clear-cart-btn")?.addEventListener("click", function () {
      S.clearCart();
      window.SmartMudiLayout.showToast("Cleared prototype restock cart.");
    });

    document.getElementById("simulate-po-btn")?.addEventListener("click", function () {
      const poModal = document.getElementById("po-preview-modal");
      const poBody = document.getElementById("po-preview-body");
      if (!poModal || !poBody) return;
      poBody.innerHTML =
        '<div class="badge badge-warning" style="margin-bottom:12px;">Simulated Prototype Draft — Not a Live Order</div>' +
        '<p style="margin:0 0 12px;font-size:0.86rem;"><strong>Store:</strong> ' + escapeHtml(D.shopInfo.name) + "<br><strong>Draft Ref:</strong> SM-PO-DEMO-" + String(Date.now()).slice(-4) + "<br><strong>Estimated Total:</strong> " + S.formatBdt(grandTotal) + "</p>" +
        Object.keys(groups).map(function (k) {
          const g = groups[k];
          return '<div style="padding:10px 12px;border:1px solid var(--border-light);border-radius:8px;margin-bottom:8px;font-size:0.84rem;"><strong>' + escapeHtml(g.supplier.name) + "</strong> — " + g.lines.length + " line item(s) · " + S.formatBdt(g.subtotal) + "</div>";
        }).join("");
      poModal.classList.add("open");
    });
  }

  function initRestockControls() {
    document.querySelectorAll("[data-close-po]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.getElementById("po-preview-modal")?.classList.remove("open");
      });
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    window.SmartMudiLayout.init();
    const page = document.body.getAttribute("data-page");

    function renderActivePage() {
      if (page === "overview") renderOverview();
      else if (page === "radar") renderRadar();
      else if (page === "inventory") renderInventory();
      else if (page === "suppliers") renderSuppliers();
      else if (page === "alerts") renderAlerts();
      else if (page === "analytics") renderAnalytics();
      else if (page === "restock") renderRestock();
    }

    if (page === "radar") initRadarControls();
    if (page === "inventory") initInventoryControls();
    if (page === "suppliers") initSuppliersControls();
    if (page === "alerts") initAlertsControls();
    if (page === "analytics") initAnalyticsControls();
    if (page === "restock") initRestockControls();

    renderActivePage();
    document.addEventListener("smartmudi:state-updated", renderActivePage);
  });
})();
