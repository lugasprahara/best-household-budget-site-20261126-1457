// HomeLedger entry point: a small hash router over the four pages of the
// book, plus the wiring for every control the views render — adding and
// deleting ledger entries, changing limits, topping up goals, filtering,
// printing and the CSV download. State lives in store.js and is saved on
// every change, so the book survives a reload.

import { activityView, budgetView, goalsView, overviewView } from './views.js';
import { categoryById, loadBook, money, nextId, resetBook, saveBook, shortDate } from './store.js';

let book = loadBook();
let activityFilter = 'all';

const viewEl = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.nav-link')];

const ROUTES = {
  '/overview': () => overviewView(book),
  '/budget': () => budgetView(book),
  '/activity': () => activityView(book, activityFilter),
  '/goals': () => goalsView(book),
};

function currentRoute() {
  const route = location.hash.replace(/^#/, '') || '/overview';
  return ROUTES[route] ? route : '/overview';
}

function render() {
  const route = currentRoute();
  viewEl.innerHTML = ROUTES[route]();
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${route}`));
  window.scrollTo(0, 0);
}

function toCsv() {
  const header = 'date,category,kind,note,amount';
  const lines = [...book.transactions]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((row) => {
      const category = categoryById(row.category);
      const note = `"${row.note.replace(/"/g, '""')}"`;
      return [row.date, category.name, category.kind, note, row.amount.toFixed(2)].join(',');
    });
  return [header, ...lines].join('\n');
}

function downloadCsv() {
  const blob = new Blob([toCsv()], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'homeledger-november-2026.csv';
  link.click();
  URL.revokeObjectURL(url);
}

// One delegated listener handles every control in whichever view is shown.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'add-form') {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    const note = String(data.get('note') ?? '').trim();
    if (!note || !(amount > 0)) return;
    book.transactions.push({
      id: nextId(book),
      date: String(data.get('date')),
      category: String(data.get('category')),
      note,
      amount,
    });
    saveBook(book);
    render();
  }
  if (form.dataset.limitForm) {
    event.preventDefault();
    const amount = Number(new FormData(form).get('limit'));
    if (amount > 0) {
      book.limits[form.dataset.limitForm] = amount;
      saveBook(book);
      render();
    }
  }
  if (form.dataset.goalForm) {
    event.preventDefault();
    const amount = Number(new FormData(form).get('amount'));
    const goal = book.goals.find((g) => g.id === form.dataset.goalForm);
    if (goal && amount > 0) {
      goal.saved = Math.round((goal.saved + amount) * 100) / 100;
      saveBook(book);
      render();
    }
  }
});

document.addEventListener('click', (event) => {
  const target = event.target;
  if (target.dataset.delete) {
    book.transactions = book.transactions.filter((row) => row.id !== target.dataset.delete);
    saveBook(book);
    render();
  }
  if (target.id === 'csv-btn') downloadCsv();
  if (target.id === 'print-btn') window.print();
  if (target.id === 'reset-btn') {
    book = resetBook();
    activityFilter = 'all';
    render();
  }
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'filter-select') {
    activityFilter = event.target.value;
    render();
  }
});

window.addEventListener('hashchange', render);
render();

// The footer line names the household and the last entry, so it is set
// from the book rather than written by hand.
const latest = [...book.transactions].sort((a, b) => b.date.localeCompare(a.date))[0];
document.getElementById('foot-note').textContent =
  `Latest entry: ${latest.note} · ${money(latest.amount)} · ${shortDate(latest.date)}`;
