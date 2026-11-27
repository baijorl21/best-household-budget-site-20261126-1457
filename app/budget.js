// Budget maths: totals, per-category spend, and formatting helpers.
import { CATEGORIES, HOUSEHOLD } from "./data.js";

export function money(value) {
  const sign = value < 0 ? "-" : "";
  return `${sign}$${Math.abs(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function totalIncome() {
  return HOUSEHOLD.income.reduce((sum, item) => sum + item.amount, 0);
}

export function spentByCategory(transactions) {
  const spent = {};
  for (const tx of transactions) {
    if (tx.amount < 0) spent[tx.category] = (spent[tx.category] || 0) + Math.abs(tx.amount);
  }
  return spent;
}

export function totalSpent(transactions) {
  return transactions.filter((tx) => tx.amount < 0).reduce((sum, tx) => sum + Math.abs(tx.amount), 0);
}

export function categoryRows(transactions, plannedOverrides = {}) {
  const spent = spentByCategory(transactions);
  return CATEGORIES.map((cat) => {
    const planned = plannedOverrides[cat.id] ?? cat.planned;
    const used = spent[cat.id] || 0;
    return {
      ...cat,
      planned,
      used,
      left: planned - used,
      percent: planned > 0 ? Math.min(100, Math.round((used / planned) * 100)) : 0,
      over: used > planned,
    };
  });
}

export function savingsRate(transactions) {
  const income = totalIncome();
  const saved = Math.abs(transactions.filter((tx) => tx.category === "savings").reduce((sum, tx) => sum + tx.amount, 0));
  return income > 0 ? Math.round((saved / income) * 100) : 0;
}

export function dailySpend(transactions) {
  const byDay = {};
  for (const tx of transactions) {
    if (tx.amount < 0 && tx.category !== "savings") {
      const day = Number(tx.date.slice(8, 10));
      byDay[day] = (byDay[day] || 0) + Math.abs(tx.amount);
    }
  }
  return byDay;
}

export function filterTransactions(transactions, { query = "", category = "all", member = "all" } = {}) {
  const q = query.trim().toLowerCase();
  return transactions.filter((tx) => {
    if (category !== "all" && tx.category !== category) return false;
    if (member !== "all" && tx.member !== member) return false;
    if (q && !tx.label.toLowerCase().includes(q)) return false;
    return true;
  });
}
