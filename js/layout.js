/**
 * SmartMudi — Shared Consistent Layout Shell
 * Injects the desktop sidebar, sticky topbar, mobile navigation drawer,
 * mobile bottom quick-nav, Round 1 compliance banner, and footer across every page.
 */

window.SmartMudiLayout = (function () {
  const NAV_ITEMS = [
    {
      section: "Core Workspace",
      items: [
        {
          id: "overview",
          label: "Dashboard",
          href: "index.html",
          icon: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
        },
        {
          id: "radar",
          label: "Smart Refill Radar",
          href: "refill-radar.html",
          badgeType: "radar",
          icon: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l5-5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>'
        },
        {
          id: "inventory",
          label: "Inventory",
          href: "inventory.html",
          icon: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>'
        },
        {
          id: "suppliers",
          label: "Supplier Prices",
          href: "suppliers.html",
          icon: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="18.5" r="1.5"/><circle cx="17.5" cy="18.5" r="1.5"/></svg>'
        }
      ]
    },
    {
      section: "Operations & Insights",
      items: [
        {
          id: "alerts",
          label: "Stock & Expiry Alerts",
          href: "alerts.html",
          badgeType: "alerts",
          icon: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>'
        },
        {
          id: "analytics",
          label: "Sales Analytics",
          href: "analytics.html",
          icon: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 15l4-4 4 3 5-6"/></svg>'
        },
        {
          id: "restock",
          label: "Digital Restocking",
          href: "restock.html",
          badgeType: "cart",
          icon: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>'
        }
      ]
    },
    {
      section: "Competition & Impact",
      items: [
        {
          id: "about",
          label: "SDG 8 & Roadmap",
          href: "about.html",
          icon: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
        }
      ]
    }
  ];

  const BOTTOM_MOBILE_TABS = [
    { id: "overview", label: "Home", href: "index.html" },
    { id: "radar", label: "Radar", href: "refill-radar.html" },
    { id: "inventory", label: "Stock", href: "inventory.html" },
    { id: "alerts", label: "Alerts", href: "alerts.html" },
    { id: "restock", label: "Restock", href: "restock.html" }
  ];

  function getBadgeCounts() {
    const state = window.SmartMudiState.load();
    const alertsCount = window.SmartMudiState.getActiveAlerts(state).length;
    const radarNeedCount = state.products.filter(function (p) {
      return window.SmartMudiState.getProductMetrics(p, state.coverageDays).recommendedQty > 0;
    }).length;
    return {
      alerts: alertsCount,
      cart: state.cart.length,
      radar: radarNeedCount
    };
  }

  function renderNavHtml(activePage) {
    const counts = getBadgeCounts();
    return NAV_ITEMS.map(function (group) {
      const links = group.items.map(function (item) {
        const isActive = item.id === activePage ? "active" : "";
        let badgeHtml = "";
        if (item.badgeType === "alerts" && counts.alerts > 0) {
          badgeHtml = '<span class="nav-badge danger">' + counts.alerts + "</span>";
        } else if (item.badgeType === "cart" && counts.cart > 0) {
          badgeHtml = '<span class="nav-badge">' + counts.cart + "</span>";
        } else if (item.badgeType === "radar" && counts.radar > 0) {
          badgeHtml = '<span class="nav-badge">' + counts.radar + "</span>";
        }
        return (
          '<a class="nav-link ' + isActive + '" href="' + item.href + '">' +
            '<span class="nav-link-left">' + item.icon + '<span>' + item.label + "</span></span>" +
            badgeHtml +
          "</a>"
        );
      }).join("");
      return '<div class="nav-section-label">' + group.section + "</div>" + links;
    }).join("");
  }

  function renderTopbarIconBadges() {
    const counts = getBadgeCounts();
    const alertBadge = document.getElementById("topbar-alert-badge");
    const cartBadge = document.getElementById("topbar-cart-badge");
    if (alertBadge) {
      alertBadge.textContent = counts.alerts;
      alertBadge.style.display = counts.alerts > 0 ? "inline-flex" : "none";
    }
    if (cartBadge) {
      cartBadge.textContent = counts.cart;
      cartBadge.style.display = counts.cart > 0 ? "inline-flex" : "none";
    }
  }

  function renderMobileBottomHtml(activePage) {
    const flatIcons = {};
    NAV_ITEMS.forEach(function (g) {
      g.items.forEach(function (it) {
        flatIcons[it.id] = it.icon.replace('class="nav-icon"', "");
      });
    });
    return BOTTOM_MOBILE_TABS.map(function (tab) {
      const isActive = tab.id === activePage ? "active" : "";
      return (
        '<a class="mobile-bottom-link ' + isActive + '" href="' + tab.href + '">' +
          flatIcons[tab.id] +
          "<span>" + tab.label + "</span>" +
        "</a>"
      );
    }).join("");
  }

  function init() {
    const body = document.body;
    const activePage = body.getAttribute("data-page") || "overview";
    const pageTitle = body.getAttribute("data-title") || "Overview Dashboard";
    const mainTarget = document.getElementById("page-root");
    if (!mainTarget) return;

    const counts = getBadgeCounts();
    const existingContent = mainTarget.innerHTML;
    mainTarget.outerHTML =
      '<div class="app-shell">' +
        '<div class="sidebar-backdrop" id="sidebar-backdrop"></div>' +
        '<aside class="sidebar" id="app-sidebar" aria-label="Primary Navigation">' +
          '<div class="sidebar-brand">' +
            '<a class="sidebar-brand-link" href="index.html" title="SmartMudi Home">' +
              '<img src="assets/smartmudi-logo.jpg" alt="SmartMudi Official Logo — Stock Smart. Buy Better. Grow Faster." class="sidebar-logo">' +
            "</a>" +
            '<button class="sidebar-close-btn" id="sidebar-close-btn" aria-label="Close navigation">&times;</button>' +
          "</div>" +
          '<nav class="sidebar-nav" id="sidebar-nav">' + renderNavHtml(activePage) + "</nav>" +
          '<div class="sidebar-footer">' +
            '<div class="sidebar-promo-card">' +
              '<div class="sidebar-promo-icon">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-4"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>' +
              "</div>" +
              "<h4>Smart Refill Radar</h4>" +
              "<p>Simulated AI restock advisor · SDG 8 Target 8.3</p>" +
              '<a href="refill-radar.html" class="sidebar-promo-btn">Open Refill Radar</a>' +
            "</div>" +
          "</div>" +
        "</aside>" +
        '<div class="app-main">' +
          '<header class="topbar">' +
            '<div class="topbar-left">' +
              '<button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open navigation menu">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
              "</button>" +
              '<img src="assets/smartmudi-logo.jpg" alt="SmartMudi" class="mobile-topbar-logo">' +
              '<div class="topbar-title-group">' +
                '<span class="topbar-greeting">Hello, Rafiqul (Sample Store) · Stock Smart. Buy Better. Grow Faster.</span>' +
                "<h1>" + pageTitle + "</h1>" +
              "</div>" +
            "</div>" +
            '<div class="topbar-right">' +
              '<form class="topbar-search-form" id="topbar-search-form">' +
                '<svg class="topbar-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
                '<input type="text" class="topbar-search-input" id="topbar-search-input" placeholder="Search SKUs...">' +
              "</form>" +
              '<span class="prototype-pill" title="Aethermind 2026 Round 1 static frontend using illustrative sample data">' +
                '<span class="pulse-dot"></span> Round 1 Sample Data' +
              "</span>" +
              '<a href="alerts.html" class="icon-circle-btn" aria-label="Stock and Expiry Alerts" title="Stock & Expiry Alerts">' +
                '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>' +
                '<span class="icon-circle-badge danger" id="topbar-alert-badge" style="display:' + (counts.alerts > 0 ? "inline-flex" : "none") + ';">' + counts.alerts + "</span>" +
              "</a>" +
              '<a href="restock.html" class="icon-circle-btn" aria-label="Digital Restocking Cart" title="Digital Restocking Cart">' +
                '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
                '<span class="icon-circle-badge" id="topbar-cart-badge" style="display:' + (counts.cart > 0 ? "inline-flex" : "none") + ';">' + counts.cart + "</span>" +
              "</a>" +
              '<button class="btn btn-outline btn-sm" id="reset-demo-btn" title="Reset sample inventory & cart to initial demo state">Reset</button>' +
              '<div class="shop-chip">' +
                '<div class="shop-avatar">BE</div>' +
                '<div class="shop-chip-text">' +
                  '<span class="shop-chip-name">Bismillah Enterprise</span>' +
                  '<span class="shop-chip-loc">Mirpur-10 · Sample</span>' +
                "</div>" +
              "</div>" +
            "</div>" +
          "</header>" +
          '<main class="page-content">' +
            '<div class="round1-banner">' +
              '<div class="round1-banner-text">' +
                '<span class="badge badge-forest">Prototype Notice</span>' +
                '<span>Showing <strong>illustrative sample data</strong> & simulated recommendations for Aethermind 2026 Round 1. Supplier prices & AI forecasts are not live or verified.</span>' +
              "</div>" +
              '<a href="about.html" class="btn btn-ghost btn-sm">Round 3 Roadmap &rarr;</a>' +
            "</div>" +
            existingContent +
          "</main>" +
          '<footer class="app-footer">' +
            '<span><strong>SmartMudi</strong> by <em>The Digital Dokandars</em> · Aethermind 2026 (Daily Goods / FMCG & Retail)</span>' +
            '<span>Round 1 Static Frontend Only · Sample Data & Illustrative Prices · Planned FastAPI + PostgreSQL + pandas in Round 3</span>' +
          "</footer>" +
        "</div>" +
        '<nav class="mobile-bottom-nav" aria-label="Quick Mobile Navigation">' +
          renderMobileBottomHtml(activePage) +
        "</nav>" +
        '<div class="toast" id="app-toast" role="status" aria-live="polite"></div>' +
      "</div>";

    bindShellEvents(activePage);
  }

  function bindShellEvents(activePage) {
    const sidebar = document.getElementById("app-sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    const openBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("sidebar-close-btn");
    const resetBtn = document.getElementById("reset-demo-btn");
    const searchForm = document.getElementById("topbar-search-form");
    const searchInput = document.getElementById("topbar-search-input");

    function closeDrawer() {
      sidebar.classList.remove("open");
      backdrop.classList.remove("open");
    }

    if (openBtn) {
      openBtn.addEventListener("click", function () {
        sidebar.classList.add("open");
        backdrop.classList.add("open");
      });
    }
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        window.SmartMudiState.reset();
        showToast("Sample demo data reset to defaults.");
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const q = searchInput.value.trim();
        if (activePage === "inventory") {
          const invSearch = document.getElementById("inv-search");
          if (invSearch) {
            invSearch.value = q;
            invSearch.dispatchEvent(new Event("input"));
          }
        } else {
          window.location.href = "inventory.html" + (q ? "?q=" + encodeURIComponent(q) : "");
        }
      });
    }

    document.addEventListener("smartmudi:state-updated", function () {
      const navEl = document.getElementById("sidebar-nav");
      if (navEl) navEl.innerHTML = renderNavHtml(activePage);
      renderTopbarIconBadges();
    });
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("app-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2800);
  }

  return {
    init: init,
    showToast: showToast
  };
})();
