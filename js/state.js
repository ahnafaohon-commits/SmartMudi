/**
 * SmartMudi — Browser-Only Prototype State Manager
 * Uses localStorage (with in-memory fallback) so interactive actions persist
 * across pages in the Round 1 static prototype without any backend or database.
 */

window.SmartMudiState = (function () {
  const STORAGE_KEY = "smartmudi_round1_state_v1";
  let memoryFallback = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function createDefaultState() {
    return {
      coverageDays: 10,
      products: clone(window.SMARTMUDI_DATA.products),
      cart: [
        {
          productId: "sku-101",
          supplierId: "sup-moulvibazar",
          qty: 10
        },
        {
          productId: "sku-102",
          supplierId: "sup-direct",
          qty: 15
        }
      ],
      dismissedAlerts: [],
      clearanceIds: []
    };
  }

  function load() {
    if (memoryFallback) return memoryFallback;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.products)) {
          memoryFallback = parsed;
          return parsed;
        }
      }
    } catch (e) {
      // Ignore storage restrictions on restricted origins
    }
    memoryFallback = createDefaultState();
    save(memoryFallback);
    return memoryFallback;
  }

  function save(state) {
    memoryFallback = state;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota / restriction errors
    }
    document.dispatchEvent(new CustomEvent("smartmudi:state-updated"));
  }

  function reset() {
    const fresh = createDefaultState();
    save(fresh);
    return fresh;
  }

  function formatBdt(amount) {
    return "৳" + Math.round(amount).toLocaleString("en-US");
  }

  function daysUntil(isoDate) {
    const today = new Date(window.SMARTMUDI_DATA.shopInfo.todayIso + "T00:00:00");
    const target = new Date(isoDate + "T00:00:00");
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
  }

  function getBestSupplierForProduct(product) {
    const suppliers = window.SMARTMUDI_DATA.suppliers;
    let best = null;
    suppliers.forEach(function (sup) {
      const price = product.supplierPrices[sup.id];
      if (typeof price === "number") {
        if (!best || price < best.price) {
          best = { supplier: sup, price: price };
        }
      }
    });
    return best;
  }

  function getProductMetrics(product, coverageDays) {
    const daily = Math.max(0.2, Number(product.avgDailySales) || 0.5);
    const daysLeft = Number((product.stock / daily).toFixed(1));
    const targetStock = Math.ceil(daily * coverageDays);
    const recommendedQty = Math.max(0, targetStock - product.stock);
    const expDays = daysUntil(product.expiryDate);
    const bestOffer = getBestSupplierForProduct(product);

    let stockStatus = "Healthy";
    if (product.stock <= Math.max(2, Math.floor(product.reorderPoint * 0.5)) || daysLeft <= 3) {
      stockStatus = "Critical";
    } else if (product.stock <= product.reorderPoint || daysLeft <= 6) {
      stockStatus = "Low Stock";
    }

    return {
      daysLeft: daysLeft,
      recommendedQty: recommendedQty,
      expDays: expDays,
      stockStatus: stockStatus,
      bestOffer: bestOffer,
      estRefillCost: bestOffer ? recommendedQty * bestOffer.price : 0
    };
  }

  function getActiveAlerts(state) {
    const alerts = [];
    state.products.forEach(function (p) {
      const m = getProductMetrics(p, state.coverageDays);
      if (m.stockStatus === "Critical" || m.stockStatus === "Low Stock") {
        const alertId = "low-" + p.id;
        if (!state.dismissedAlerts.includes(alertId)) {
          alerts.push({
            id: alertId,
            type: "low-stock",
            severity: m.stockStatus === "Critical" ? "critical" : "warning",
            product: p,
            metrics: m,
            title: p.name + " — " + (m.stockStatus === "Critical" ? "Critical Low Stock" : "Low Stock Warning"),
            description: "Only " + p.stock + " " + p.unit + "(s) left (~" + m.daysLeft + " days of sample demand)."
          });
        }
      }
      if (m.expDays <= 14) {
        const expAlertId = "exp-" + p.id;
        if (!state.dismissedAlerts.includes(expAlertId)) {
          alerts.push({
            id: expAlertId,
            type: "expiry",
            severity: m.expDays <= 5 ? "critical" : "warning",
            product: p,
            metrics: m,
            title: p.name + " — Expiring in " + Math.max(0, m.expDays) + " day(s)",
            description: "Batch expiry: " + p.expiryDate + ". Current shelf qty: " + p.stock + " " + p.unit + "(s)."
          });
        }
      }
    });
    return alerts.sort(function (a, b) {
      if (a.severity === b.severity) return 0;
      return a.severity === "critical" ? -1 : 1;
    });
  }

  function addToCart(productId, supplierId, qty) {
    if (qty <= 0) return;
    const state = load();
    const existing = state.cart.find(function (item) {
      return item.productId === productId && item.supplierId === supplierId;
    });
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ productId: productId, supplierId: supplierId, qty: qty });
    }
    save(state);
  }

  function updateCartQty(index, delta) {
    const state = load();
    if (!state.cart[index]) return;
    state.cart[index].qty += delta;
    if (state.cart[index].qty <= 0) {
      state.cart.splice(index, 1);
    }
    save(state);
  }

  function removeFromCart(index) {
    const state = load();
    state.cart.splice(index, 1);
    save(state);
  }

  function clearCart() {
    const state = load();
    state.cart = [];
    save(state);
  }

  function adjustStock(productId, delta) {
    const state = load();
    const prod = state.products.find(function (p) { return p.id === productId; });
    if (!prod) return;
    prod.stock = Math.max(0, prod.stock + delta);
    save(state);
  }

  function addProduct(newProd) {
    const state = load();
    state.products.unshift(newProd);
    save(state);
  }

  function setCoverageDays(days) {
    const state = load();
    state.coverageDays = days;
    save(state);
  }

  function dismissAlert(alertId) {
    const state = load();
    if (!state.dismissedAlerts.includes(alertId)) {
      state.dismissedAlerts.push(alertId);
      save(state);
    }
  }

  function toggleClearance(productId) {
    const state = load();
    const idx = state.clearanceIds.indexOf(productId);
    if (idx === -1) {
      state.clearanceIds.push(productId);
    } else {
      state.clearanceIds.splice(idx, 1);
    }
    save(state);
  }

  return {
    load: load,
    save: save,
    reset: reset,
    formatBdt: formatBdt,
    daysUntil: daysUntil,
    getBestSupplierForProduct: getBestSupplierForProduct,
    getProductMetrics: getProductMetrics,
    getActiveAlerts: getActiveAlerts,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    adjustStock: adjustStock,
    addProduct: addProduct,
    setCoverageDays: setCoverageDays,
    dismissAlert: dismissAlert,
    toggleClearance: toggleClearance
  };
})();
