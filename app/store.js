// HomeLedger store: keeps the household's book in localStorage, seeds it
// from data.js on first run, and does every sum the pages show so the
// figures on screen always agree with each other.

import { CATEGORIES, HOUSEHOLD, SEED_BILLS, SEED_GOALS, SEED_TRANSACTIONS } from './data.js';

const STORAGE_KEY = 'homeledger.book.v1';

function freshBook() {
  return {
    transactions: SEED_TRANSACTIONS.map((row) => ({ ...row })),
    bills: SEED_BILLS.map((row) => ({ ...row })),
    goals: SEED_GOALS.map((row) => ({ ...row })),
    limits: Object.fromEntries(
      CATEGORIES.filter((c) => c.kind === 'expense').map((c) => [c.id, c.limit]),
    ),
  };
}

export function loadBook() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && parsed.limits) return parsed;
    }
  } catch {
    // A damaged saved book falls back to the seed rather than a blank page.
  }
  const book = freshBook();
  saveBook(book);
  return book;
}

export function saveBook(book) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(book));
  } catch {
    // Storage can be unavailable (private mode); the book still works in memory.
  }
}

export function resetBook() {
  const book = freshBook();
  saveBook(book);
  return book;
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

export function money(value) {
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(value);
  return `${sign}$${abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function shortDate(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [year, month, day] = iso.split('-').map(Number);
  return `${months[month - 1]} ${day}, ${year}`;
}

export function monthRows(book) {
  return book.transactions.filter((row) => row.date.startsWith(HOUSEHOLD.monthPrefix));
}

// Every headline figure for the month, computed once from the same rows.
export function monthSummary(book) {
  const rows = monthRows(book);
  let income = 0;
  let spent = 0;
  const byCategory = new Map();
  for (const row of rows) {
    const category = categoryById(row.category);
    if (category.kind === 'income') income += row.amount;
    else {
      spent += row.amount;
      byCategory.set(row.category, (byCategory.get(row.category) ?? 0) + row.amount);
    }
  }
  const limitTotal = Object.values(book.limits).reduce((sum, n) => sum + n, 0);
  return {
    income,
    spent,
    left: income - spent,
    limitTotal,
    limitLeft: limitTotal - spent,
    savingsRate: income > 0 ? Math.max(0, ((income - spent) / income) * 100) : 0,
    byCategory,
    count: rows.length,
  };
}

// Spending per week of the month (days 1-7, 8-14, 15-21, 22-end), for the bar chart.
export function weeklySpending(book) {
  const weeks = [0, 0, 0, 0];
  for (const row of monthRows(book)) {
    if (categoryById(row.category).kind !== 'expense') continue;
    const day = Number(row.date.slice(8, 10));
    weeks[Math.min(3, Math.floor((day - 1) / 7))] += row.amount;
  }
  return weeks.map((total, i) => ({ label: `Week ${i + 1}`, total }));
}

export function nextId(book) {
  return `x${Date.now().toString(36)}${book.transactions.length}`;
}
