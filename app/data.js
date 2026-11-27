// Seed household data for November 2026. Amounts are in US dollars.
export const HOUSEHOLD = {
  name: "The Hartono household",
  members: ["Raka", "Sinta", "Bima"],
  month: "November 2026",
  income: [
    { source: "Raka — salary", amount: 2850, day: 1 },
    { source: "Sinta — freelance design", amount: 940, day: 12 },
    { source: "Savings interest", amount: 18, day: 20 },
  ],
};

export const CATEGORIES = [
  { id: "housing", name: "Housing", planned: 1050, color: "#2563eb" },
  { id: "groceries", name: "Groceries", planned: 520, color: "#16a34a" },
  { id: "utilities", name: "Utilities", planned: 210, color: "#d97706" },
  { id: "transport", name: "Transport", planned: 240, color: "#7c3aed" },
  { id: "kids", name: "Kids & school", planned: 180, color: "#db2777" },
  { id: "health", name: "Health", planned: 120, color: "#0891b2" },
  { id: "fun", name: "Eating out & fun", planned: 160, color: "#ea580c" },
  { id: "savings", name: "Savings", planned: 500, color: "#059669" },
];

export const SEED_TRANSACTIONS = [
  { id: 1, date: "2026-11-01", label: "Rent — Maple St apartment", category: "housing", amount: -1050, member: "Raka" },
  { id: 2, date: "2026-11-02", label: "Groceries — FreshMart weekly shop", category: "groceries", amount: -132.4, member: "Sinta" },
  { id: 3, date: "2026-11-03", label: "Electricity bill", category: "utilities", amount: -86.2, member: "Raka" },
  { id: 4, date: "2026-11-04", label: "Bus passes (family)", category: "transport", amount: -75, member: "Sinta" },
  { id: 5, date: "2026-11-05", label: "School lunch top-up", category: "kids", amount: -42, member: "Sinta" },
  { id: 6, date: "2026-11-06", label: "Pharmacy — vitamins", category: "health", amount: -28.6, member: "Raka" },
  { id: 7, date: "2026-11-07", label: "Groceries — market vegetables", category: "groceries", amount: -64.8, member: "Sinta" },
  { id: 8, date: "2026-11-08", label: "Family pizza night", category: "fun", amount: -46.5, member: "Raka" },
  { id: 9, date: "2026-11-09", label: "Internet bill", category: "utilities", amount: -54.99, member: "Raka" },
  { id: 10, date: "2026-11-10", label: "Fuel — car", category: "transport", amount: -58.3, member: "Raka" },
  { id: 11, date: "2026-11-11", label: "Groceries — FreshMart", category: "groceries", amount: -118.25, member: "Sinta" },
  { id: 12, date: "2026-11-12", label: "Sinta — freelance payout", category: "income", amount: 940, member: "Sinta" },
  { id: 13, date: "2026-11-13", label: "Kids' shoes", category: "kids", amount: -57.9, member: "Sinta" },
  { id: 14, date: "2026-11-14", label: "Cinema tickets", category: "fun", amount: -36, member: "Raka" },
  { id: 15, date: "2026-11-15", label: "Water bill", category: "utilities", amount: -31.4, member: "Raka" },
  { id: 16, date: "2026-11-16", label: "Groceries — bulk rice & oil", category: "groceries", amount: -92.1, member: "Sinta" },
  { id: 17, date: "2026-11-17", label: "Dentist check-up", category: "health", amount: -65, member: "Sinta" },
  { id: 18, date: "2026-11-18", label: "Transfer to emergency fund", category: "savings", amount: -500, member: "Raka" },
  { id: 19, date: "2026-11-19", label: "Train tickets — family trip", category: "transport", amount: -84, member: "Raka" },
  { id: 20, date: "2026-11-20", label: "Savings interest", category: "income", amount: 18, member: "Raka" },
  { id: 21, date: "2026-11-21", label: "Groceries — weekend shop", category: "groceries", amount: -77.35, member: "Sinta" },
  { id: 22, date: "2026-11-22", label: "Birthday gift for Bima", category: "kids", amount: -39.99, member: "Sinta" },
  { id: 23, date: "2026-11-23", label: "Coffee & cake out", category: "fun", amount: -24.8, member: "Raka" },
  { id: 24, date: "2026-11-24", label: "Phone plans", category: "utilities", amount: -45, member: "Raka" },
  { id: 25, date: "2026-11-25", label: "Groceries — FreshMart", category: "groceries", amount: -104.6, member: "Sinta" },
];

export const GOALS = [
  { id: "emergency", name: "Emergency fund", target: 6000, saved: 4250, note: "Three months of essentials" },
  { id: "holiday", name: "Family holiday", target: 1800, saved: 1120, note: "Beach week in March" },
  { id: "laptop", name: "Sinta's work laptop", target: 1200, saved: 640, note: "Replace the 2019 machine" },
];

export const BILLS = [
  { name: "Rent", amount: 1050, due: "1 Dec", category: "housing" },
  { name: "Electricity", amount: 86, due: "3 Dec", category: "utilities" },
  { name: "Internet", amount: 55, due: "9 Dec", category: "utilities" },
  { name: "Phone plans", amount: 45, due: "24 Dec", category: "utilities" },
  { name: "School fees", amount: 180, due: "5 Dec", category: "kids" },
];

export const HISTORY = [
  { month: "Jun", income: 3740, spent: 3180 },
  { month: "Jul", income: 3690, spent: 3310 },
  { month: "Aug", income: 3810, spent: 3245 },
  { month: "Sep", income: 3755, spent: 3090 },
  { month: "Oct", income: 3790, spent: 3215 },
];
