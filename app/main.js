// HearthLedger entry: hash routing, local state, and form wiring.
import { SEED_TRANSACTIONS } from "./data.js";
import { budgetView, goalsView, overviewView, reportsView, transactionsView } from "./views.js";

const STORAGE_KEY = "hearthledger-v1";

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.transactions)) return { filters: { query: "", category: "all", member: "all" }, ...saved };
  } catch {
    // fall through to seed state
  }
  return {
    transactions: SEED_TRANSACTIONS,
    planned: {},
    goalAdds: {},
    filters: { query: "", category: "all", member: "all" },
  };
}

const state = loadState();

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ transactions: state.transactions, planned: state.planned, goalAdds: state.goalAdds }));
}

const ROUTES = {
  overview: overviewView,
  budget: budgetView,
  transactions: transactionsView,
  goals: goalsView,
  reports: reportsView,
};

function currentRoute() {
  const name = location.hash.replace(/^#\/?/, "").split("/")[0];
  return ROUTES[name] ? name : "overview";
}

function render() {
  const route = currentRoute();
  document.querySelectorAll("[data-route]").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === route);
  });
  document.getElementById("app").innerHTML = ROUTES[route](state);
  wireForms(route);
}

function wireForms(route) {
  if (route === "budget") {
    document.getElementById("plan-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.target);
      for (const [key, value] of form.entries()) state.planned[key] = Number(value) || 0;
      save();
      render();
    });
  }
  if (route === "transactions") {
    const filterForm = document.getElementById("filter-form");
    filterForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.target);
      state.filters = { query: String(form.get("query") || ""), category: String(form.get("category")), member: String(form.get("member")) };
      render();
    });
    // Live search: re-render as the user types, keeping focus in the search box.
    filterForm?.querySelector('[name="query"]')?.addEventListener("input", (event) => {
      state.filters.query = event.target.value;
      const cursor = event.target.selectionStart;
      render();
      const box = document.querySelector('[name="query"]');
      box?.focus();
      box?.setSelectionRange(cursor, cursor);
    });
    document.getElementById("add-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.target);
      const amount = Math.abs(Number(form.get("amount")) || 0);
      if (!amount) return;
      state.transactions.push({
        id: Date.now(),
        date: "2026-11-27",
        label: String(form.get("label")),
        category: String(form.get("category")),
        amount: -amount,
        member: String(form.get("member")),
      });
      save();
      render();
    });
  }
  if (route === "goals") {
    document.querySelectorAll(".goal-form").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const amount = Math.abs(Number(new FormData(form).get("amount")) || 0);
        if (!amount) return;
        state.goalAdds[form.dataset.goal] = (state.goalAdds[form.dataset.goal] || 0) + amount;
        save();
        render();
      });
    });
  }
}

window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
});
render();
