// Page views. Each returns HTML for the #app container.
import { BILLS, CATEGORIES, GOALS, HISTORY, HOUSEHOLD } from "./data.js";
import { categoryRows, dailySpend, filterTransactions, money, savingsRate, totalIncome, totalSpent } from "./budget.js";
import { categoryBars, dailyStrip, trendChart } from "./charts.js";

function statCard(label, value, sub) {
  return `<section class="card stat"><h3>${label}</h3><p class="stat-value">${value}</p><p class="stat-sub">${sub}</p></section>`;
}

function categoryCard(row) {
  const state = row.over ? "over" : row.percent >= 85 ? "warn" : "ok";
  return `<section class="card cat-card">
    <div class="cat-head"><h3><span class="dot" style="background:${row.color}"></span>${row.name}</h3><span class="badge ${state}">${row.percent}%</span></div>
    <div class="progress"><span style="width:${row.percent}%;background:${row.color}"></span></div>
    <p class="cat-line">${money(row.used)} spent of ${money(row.planned)} planned</p>
    <p class="cat-line ${row.left < 0 ? "neg" : ""}">${row.left >= 0 ? `${money(row.left)} left` : `${money(Math.abs(row.left))} over`}</p>
  </section>`;
}

export function overviewView(state) {
  const rows = categoryRows(state.transactions, state.planned);
  const income = totalIncome();
  const spent = totalSpent(state.transactions);
  const left = income - spent;
  const rate = savingsRate(state.transactions);
  const top = [...rows].sort((a, b) => b.used - a.used).slice(0, 4);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  return `<h1>${HOUSEHOLD.name} — ${HOUSEHOLD.month}</h1>
  <p class="lede">One calm view of the month: what came in, what went out, and what is still safe to spend.</p>
  <div class="grid stats">
    ${statCard("Income", money(income), "Salary, freelance and interest")}
    ${statCard("Spent so far", money(spent), `${Math.round((spent / income) * 100)}% of income`)}
    ${statCard("Left to spend", money(left), "Across all categories")}
    ${statCard("Savings rate", `${rate}%`, "Moved to savings this month")}
  </div>
  <div class="grid two">
    <section class="card"><h2>Biggest categories</h2>${categoryBars(top)}<p><a href="#/budget">See the full budget →</a></p></section>
    <section class="card"><h2>Coming bills</h2><ul class="bill-list">${BILLS.map((b) => `<li><span>${b.name}</span><span>${money(b.amount)} · ${b.due}</span></li>`).join("")}</ul></section>
  </div>
  <section class="card"><h2>Recent activity</h2>${transactionTable(recent)}<p><a href="#/transactions">All transactions →</a></p></section>`;
}

export function budgetView(state) {
  const rows = categoryRows(state.transactions, state.planned);
  const plannedTotal = rows.reduce((sum, r) => sum + r.planned, 0);
  return `<h1>Monthly budget</h1>
  <p class="lede">Planned ${money(plannedTotal)} against ${money(totalIncome())} of income. Adjust any plan — changes save in this browser.</p>
  <div class="grid cats">${rows.map(categoryCard).join("")}</div>
  <section class="card"><h2>Adjust the plan</h2>
  <form id="plan-form" class="plan-form">
    ${rows.map((r) => `<label>${r.name}<input type="number" min="0" step="10" name="${r.id}" value="${r.planned}"></label>`).join("")}
    <button type="submit">Save plan</button>
  </form></section>`;
}

function transactionTable(list) {
  if (!list.length) return `<p class="empty">No transactions match. Try clearing the filters.</p>`;
  const name = (id) => (id === "income" ? "Income" : CATEGORIES.find((c) => c.id === id)?.name || id);
  return `<table class="tx-table"><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Who</th><th class="num">Amount</th></tr></thead>
  <tbody>${list.map((tx) => `<tr><td>${tx.date.slice(5)}</td><td>${tx.label}</td><td>${name(tx.category)}</td><td>${tx.member}</td><td class="num ${tx.amount < 0 ? "" : "pos"}">${tx.amount < 0 ? "-" : "+"}${money(Math.abs(tx.amount)).slice(0)}</td></tr>`).join("")}</tbody></table>`;
}

export function transactionsView(state) {
  const filtered = filterTransactions(state.transactions, state.filters);
  const sorted = [...filtered].sort((a, b) => b.date.localeCompare(a.date));
  const total = filtered.reduce((sum, tx) => sum + tx.amount, 0);
  return `<h1>Transactions</h1>
  <p class="lede">${filtered.length} shown · net ${money(total)}. Search, filter, or add today's spending.</p>
  <form id="filter-form" class="filter-bar">
    <input type="search" name="query" placeholder="Search labels…" value="${state.filters.query}">
    <select name="category"><option value="all">All categories</option>${CATEGORIES.map((c) => `<option value="${c.id}" ${state.filters.category === c.id ? "selected" : ""}>${c.name}</option>`).join("")}<option value="income" ${state.filters.category === "income" ? "selected" : ""}>Income</option></select>
    <select name="member"><option value="all">Everyone</option>${HOUSEHOLD.members.map((m) => `<option ${state.filters.member === m ? "selected" : ""}>${m}</option>`).join("")}</select>
    <button type="submit">Filter</button>
  </form>
  <section class="card">${transactionTable(sorted)}</section>
  <section class="card"><h2>Add a transaction</h2>
  <form id="add-form" class="add-form">
    <label>Label<input name="label" required placeholder="Groceries — market"></label>
    <label>Amount ($)<input name="amount" type="number" step="0.01" min="0" required placeholder="42.50"></label>
    <label>Category<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("")}</select></label>
    <label>Who<select name="member">${HOUSEHOLD.members.map((m) => `<option>${m}</option>`).join("")}</select></label>
    <button type="submit">Add expense</button>
  </form></section>`;
}

export function goalsView(state) {
  return `<h1>Savings goals</h1>
  <p class="lede">Goals the household is funding together. Add a contribution and watch the bars move.</p>
  <div class="grid cats">${GOALS.map((g) => {
    const saved = g.saved + (state.goalAdds[g.id] || 0);
    const pct = Math.min(100, Math.round((saved / g.target) * 100));
    return `<section class="card cat-card"><h3>${g.name}</h3><p class="cat-line">${g.note}</p>
    <div class="progress"><span style="width:${pct}%;background:#059669"></span></div>
    <p class="cat-line">${money(saved)} of ${money(g.target)} · ${pct}%</p>
    <form class="goal-form" data-goal="${g.id}"><input type="number" min="1" step="5" name="amount" placeholder="$" aria-label="Add to ${g.name}"><button type="submit">Add</button></form></section>`;
  }).join("")}</div>`;
}

export function reportsView(state) {
  const rows = categoryRows(state.transactions, state.planned);
  const current = { month: "Nov", income: totalIncome(), spent: totalSpent(state.transactions) };
  return `<h1>Reports</h1>
  <p class="lede">Where the money went, and how November compares with the last five months.</p>
  <section class="card"><h2>Income vs spending</h2>${trendChart(HISTORY, current)}</section>
  <div class="grid two">
    <section class="card"><h2>Spending by category</h2>${categoryBars(rows)}</section>
    <section class="card"><h2>Daily spending in November</h2>${dailyStrip(dailySpend(state.transactions))}<p class="stat-sub">Darker days cost more. Rent day (1st) and savings day (18th) stand out.</p></section>
  </div>`;
}
