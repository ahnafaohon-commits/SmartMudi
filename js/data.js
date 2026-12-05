/**
 * SmartMudi — Round 1 Static Sample Dataset
 * IMPORTANT: All products, stock levels, sales figures, and supplier prices below
 * are illustrative sample data for the Round 1 UI prototype only.
 * They do not represent live, verified market prices or real-time store feeds.
 */

window.SMARTMUDI_DATA = {
  shopInfo: {
    name: "Bismillah Enterprise (Sample Store)",
    owner: "Md. Rafiqul Islam (Sample Profile)",
    location: "Mirpur-10, Dhaka",
    todayIso: "2026-12-05"
  },

  suppliers: [
    {
      id: "sup-moulvibazar",
      name: "Moulvibazar Wholesale Hub",
      badge: "Old Dhaka Wholesale (Sample)",
      deliveryEta: "Next morning (8–11 AM)",
      minOrderBdt: 2500,
      minOrderQty: 5,
      paymentTerms: "Cash / bKash"
    },
    {
      id: "sup-karwan",
      name: "Karwan Bazar Traders",
      badge: "Central Distributor (Sample)",
      deliveryEta: "Same day (4–6 hrs)",
      minOrderBdt: 2000,
      minOrderQty: 4,
      paymentTerms: "Cash / MFS"
    },
    {
      id: "sup-mirpur",
      name: "Mirpur FMCG Depot",
      badge: "Local Area Hub (Sample)",
      deliveryEta: "Within 3 hrs",
      minOrderBdt: 1200,
      minOrderQty: 2,
      paymentTerms: "Cash on Delivery"
    },
    {
      id: "sup-direct",
      name: "Dhaka Direct B2B",
      badge: "Bulk Pack Supplier (Sample)",
      deliveryEta: "24 hrs",
      minOrderBdt: 4000,
      minOrderQty: 8,
      paymentTerms: "Bank / bKash"
    }
  ],

  products: [
    {
      id: "sku-101",
      name: "Miniket Rice (25 kg Sack)",
      category: "Rice & Grains",
      unit: "sack",
      stock: 3,
      reorderPoint: 6,
      avgDailySales: 1.4,
      retailPrice: 1850,
      marketAvgWholesale: 1740,
      expiryDate: "2027-06-15",
      supplierPrices: {
        "sup-moulvibazar": 1685,
        "sup-karwan": 1710,
        "sup-mirpur": 1735,
        "sup-direct": 1695
      }
    },
    {
      id: "sku-102",
      name: "Rupchanda Soyabean Oil (5L Bottle)",
      category: "Cooking Oil",
      unit: "bottle",
      stock: 4,
      reorderPoint: 10,
      avgDailySales: 2.2,
      retailPrice: 845,
      marketAvgWholesale: 810,
      expiryDate: "2027-04-20",
      supplierPrices: {
        "sup-moulvibazar": 788,
        "sup-karwan": 795,
        "sup-mirpur": 808,
        "sup-direct": 782
      }
    },
    {
      id: "sku-103",
      name: "Pran UHT Fresh Milk (1L Pack)",
      category: "Dairy & Beverages",
      unit: "pack",
      stock: 9,
      reorderPoint: 12,
      avgDailySales: 3.5,
      retailPrice: 100,
      marketAvgWholesale: 91,
      expiryDate: "2026-12-08",
      supplierPrices: {
        "sup-moulvibazar": 88,
        "sup-karwan": 86,
        "sup-mirpur": 89,
        "sup-direct": 87
      }
    },
    {
      id: "sku-104",
      name: "Teer Whole Wheat Atta (2 kg)",
      category: "Rice & Grains",
      unit: "pack",
      stock: 6,
      reorderPoint: 12,
      avgDailySales: 2.8,
      retailPrice: 125,
      marketAvgWholesale: 114,
      expiryDate: "2027-02-10",
      supplierPrices: {
        "sup-moulvibazar": 108,
        "sup-karwan": 110,
        "sup-mirpur": 113,
        "sup-direct": 107
      }
    },
    {
      id: "sku-105",
      name: "ACI Pure Vacuum Salt (1 kg)",
      category: "Spices & Essentials",
      unit: "pack",
      stock: 22,
      reorderPoint: 10,
      avgDailySales: 2.0,
      retailPrice: 42,
      marketAvgWholesale: 36,
      expiryDate: "2028-01-01",
      supplierPrices: {
        "sup-moulvibazar": 33,
        "sup-karwan": 34,
        "sup-mirpur": 35,
        "sup-direct": 33
      }
    },
    {
      id: "sku-106",
      name: "Fresh Refined Sugar (1 kg)",
      category: "Spices & Essentials",
      unit: "pack",
      stock: 5,
      reorderPoint: 15,
      avgDailySales: 4.0,
      retailPrice: 135,
      marketAvgWholesale: 126,
      expiryDate: "2027-09-30",
      supplierPrices: {
        "sup-moulvibazar": 120,
        "sup-karwan": 122,
        "sup-mirpur": 124,
        "sup-direct": 121
      }
    },
    {
      id: "sku-107",
      name: "Olympic Energy Plus Biscuit (Family Pack)",
      category: "Snacks & Biscuits",
      unit: "pack",
      stock: 14,
      reorderPoint: 10,
      avgDailySales: 1.8,
      retailPrice: 70,
      marketAvgWholesale: 61,
      expiryDate: "2026-12-11",
      supplierPrices: {
        "sup-moulvibazar": 58,
        "sup-karwan": 57,
        "sup-mirpur": 60,
        "sup-direct": 58
      }
    },
    {
      id: "sku-108",
      name: "Ispahani Mirzapore Tea (400g)",
      category: "Dairy & Beverages",
      unit: "pack",
      stock: 11,
      reorderPoint: 8,
      avgDailySales: 1.1,
      retailPrice: 220,
      marketAvgWholesale: 198,
      expiryDate: "2027-07-18",
      supplierPrices: {
        "sup-moulvibazar": 191,
        "sup-karwan": 194,
        "sup-mirpur": 197,
        "sup-direct": 190
      }
    },
    {
      id: "sku-109",
      name: "Maggi 2-Minute Noodles (8-Pack)",
      category: "Snacks & Biscuits",
      unit: "bundle",
      stock: 4,
      reorderPoint: 9,
      avgDailySales: 1.9,
      retailPrice: 160,
      marketAvgWholesale: 145,
      expiryDate: "2026-12-14",
      supplierPrices: {
        "sup-moulvibazar": 139,
        "sup-karwan": 137,
        "sup-mirpur": 143,
        "sup-direct": 138
      }
    },
    {
      id: "sku-110",
      name: "Lux Soft Touch Soap (150g)",
      category: "Personal Care",
      unit: "bar",
      stock: 28,
      reorderPoint: 12,
      avgDailySales: 2.3,
      retailPrice: 65,
      marketAvgWholesale: 56,
      expiryDate: "2027-11-25",
      supplierPrices: {
        "sup-moulvibazar": 53,
        "sup-karwan": 54,
        "sup-mirpur": 55,
        "sup-direct": 52
      }
    },
    {
      id: "sku-111",
      name: "Radhuni Turmeric Powder (200g)",
      category: "Spices & Essentials",
      unit: "pack",
      stock: 7,
      reorderPoint: 10,
      avgDailySales: 1.6,
      retailPrice: 95,
      marketAvgWholesale: 84,
      expiryDate: "2027-05-01",
      supplierPrices: {
        "sup-moulvibazar": 79,
        "sup-karwan": 81,
        "sup-mirpur": 83,
        "sup-direct": 80
      }
    },
    {
      id: "sku-112",
      name: "Rin Advanced Detergent (1 kg)",
      category: "Personal Care",
      unit: "pack",
      stock: 16,
      reorderPoint: 8,
      avgDailySales: 1.3,
      retailPrice: 145,
      marketAvgWholesale: 130,
      expiryDate: "2028-02-12",
      supplierPrices: {
        "sup-moulvibazar": 124,
        "sup-karwan": 126,
        "sup-mirpur": 129,
        "sup-direct": 123
      }
    }
  ],

  salesHistory7d: [
    { label: "Sat", salesBdt: 14200, restockBdt: 8500, orders: 64 },
    { label: "Sun", salesBdt: 15800, restockBdt: 6200, orders: 71 },
    { label: "Mon", salesBdt: 13600, restockBdt: 4000, orders: 59 },
    { label: "Tue", salesBdt: 16400, restockBdt: 11200, orders: 76 },
    { label: "Wed", salesBdt: 17900, restockBdt: 5400, orders: 82 },
    { label: "Thu", salesBdt: 19800, restockBdt: 9600, orders: 91 },
    { label: "Fri", salesBdt: 21400, restockBdt: 7200, orders: 98 }
  ],

  salesHistory30d: [
    { label: "Wk 1", salesBdt: 96400, restockBdt: 48200, orders: 420 },
    { label: "Wk 2", salesBdt: 104200, restockBdt: 51900, orders: 455 },
    { label: "Wk 3", salesBdt: 111800, restockBdt: 53400, orders: 489 },
    { label: "Wk 4", salesBdt: 119100, restockBdt: 52100, orders: 541 }
  ]
};
