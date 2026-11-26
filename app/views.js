// HomeLedger views: one render function per page of the book. Each takes
// the current book (and the activity filter) and returns the HTML for the
// page; main.js wires the forms and buttons after the HTML lands.

import { CATEGORIES, HOUSEHOLD, HOUSE_RULES } from './data.js';
import { barChart, donutChart } from './charts.js';
import { categoryById, money, monthRows, monthSummary, shortDate, weeklySpending } from './store.js';

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

function chip(category) {
  return `<span class="chip" style="--chip:${category.color}">${esc(category.name)}</span>`;
}

function progressBar(spent, limit) {
  const pct = limit > 0 ? (spent / limit) * 100 : 0;
  const state = pct > 100 ? 'over' : pct >= 85 ? 'warn' : 'ok';
  return `<div class="bar-track" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100">
    <div class="bar-fill ${state}" style="width:${Math.min(100, pct).toFixed(1)}%"></div>
  </div>`;
}

function statusLine(spent, limit) {
  const pct = limit > 0 ? Math.round((spent / limit) * 100) : 0;
  if (spent > limit) return `<span class="status over">${money(spent - limit)} over the limit · ${pct}% used</span>`;
  return `<span class="status">${money(limit - spent)} left · ${pct}% used</span>`;
}

export function overviewView(book) {
  const summary = monthSummary(book);
  const donutEntries = CATEGORIES.filter((c) => c.kind === 'expense')
    .map((c) => ({ name: c.name, color: c.color, value: summary.byCategory.get(c.id) ?? 0 }))
    .filter((e) => e.value > 0)
    .sort((a, b) => b.value - a.value);
  const legend = donutEntries
    .map((e) => `<li><span class="dot" style="--chip:${e.color}"></span>${esc(e.name)}<strong>${money(e.value)}</strong></li>`)
    .join('');
  const bills = [...book.bills]
    .sort((a, b) => a.due.localeCompare(b.due))
    .map((b) => `<li><div><strong>${esc(b.name)}</strong><span>Due ${shortDate(b.due)}</span></div><strong>${money(b.amount)}</strong></li>`)
    .join('');
  const recent = [...monthRows(book)]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 5)
    .map((row) => {
      const category = categoryById(row.category);
      const sign = category.kind === 'income' ? '+' : '-';
      return `<li>${chip(category)}<div><strong>${esc(row.note)}</strong><span>${shortDate(row.date)}</span></div>
        <strong class="${category.kind}">${sign}${money(row.amount)}</strong></li>`;
    })
    .join('');
  return `
  <section class="page-head">
    <h2>${HOUSEHOLD.monthLabel} at a glance</h2>
    <p>The whole month on one page: what came in, what went out, and what is still ahead.</p>
  </section>
  <section class="stat-grid">
    <article class="stat"><span>Money in</span><strong>${money(summary.income)}</strong><small>Salary, side work and cashback</small></article>
    <article class="stat"><span>Money out</span><strong>${money(summary.spent)}</strong><small>Across ${summary.count} recorded entries</small></article>
    <article class="stat"><span>Left this month</span><strong>${money(summary.left)}</strong><small>Before the bills below land</small></article>
    <article class="stat"><span>Savings rate</span><strong>${summary.savingsRate.toFixed(0)}%</strong><small>Of income not spent so far</small></article>
  </section>
  <section class="two-col">
    <article class="card">
      <h3>Where the money went</h3>
      <div class="donut-wrap">${donutChart(donutEntries, money(summary.spent), 'spent')}</div>
      <ul class="legend">${legend}</ul>
    </article>
    <article class="card">
      <h3>Spending by week</h3>
      ${barChart(weeklySpending(book))}
      <p class="card-note">Week 1 carries the rent, so it always towers over the rest — the shape to watch is whether weeks 3 and 4 stay calm.</p>
      <h3 class="sub-head">Coming up</h3>
      <ul class="plain-list">${bills}</ul>
    </article>
  </section>
  <section class="card">
    <h3>Latest entries</h3>
    <ul class="row-list">${recent}</ul>
    <p><a class="text-link" href="#/activity">See the full ledger and add an entry →</a></p>
  </section>`;
}

export function budgetView(book) {
  const summary = monthSummary(book);
  const incomeCards = CATEGORIES.filter((c) => c.kind === 'income')
    .map((c) => {
      const total = monthRows(book).filter((r) => r.category === c.id).reduce((s, r) => s + r.amount, 0);
      return `<article class="cat-card income-card">
        <div class="cat-top"><span class="dot" style="--chip:${c.color}"></span><h4>${esc(c.name)}</h4></div>
        <p class="cat-note">${esc(c.note)}</p>
        <p class="cat-figures"><strong>${money(total)}</strong> received in ${HOUSEHOLD.monthLabel}</p>
      </article>`;
    })
    .join('');
  const expenseCards = CATEGORIES.filter((c) => c.kind === 'expense')
    .map((c) => {
      const limit = book.limits[c.id] ?? c.limit;
      const spent = summary.byCategory.get(c.id) ?? 0;
      return `<article class="cat-card">
        <div class="cat-top"><span class="dot" style="--chip:${c.color}"></span><h4>${esc(c.name)}</h4></div>
        <p class="cat-note">${esc(c.note)}</p>
        <p class="cat-figures"><strong>${money(spent)}</strong> of ${money(limit)}</p>
        ${progressBar(spent, limit)}
        ${statusLine(spent, limit)}
        <form class="limit-form" data-limit-form="${c.id}">
          <label>New limit <input type="number" name="limit" min="1" step="1" value="${limit}" required></label>
          <button type="submit">Set limit</button>
        </form>
      </article>`;
    })
    .join('');
  return `
  <section class="page-head">
    <h2>Budget &amp; limits</h2>
    <p>Every expense category has a monthly limit the household set for itself. Bars turn amber near the edge and red past it — and a limit can be changed right here when life changes first.</p>
  </section>
  <h3 class="section-title">Money in — ${money(summary.income)} this month</h3>
  <section class="cat-grid">${incomeCards}</section>
  <h3 class="section-title">Money out — ${money(summary.spent)} of ${money(summary.limitTotal)} in limits</h3>
  <section class="cat-grid">${expenseCards}</section>`;
}

export function activityView(book, filter) {
  const rows = [...monthRows(book)]
    .filter((row) => filter === 'all' || row.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const outTotal = rows.filter((r) => categoryById(r.category).kind === 'expense').reduce((s, r) => s + r.amount, 0);
  const inTotal = rows.filter((r) => categoryById(r.category).kind === 'income').reduce((s, r) => s + r.amount, 0);
  const options = CATEGORIES.map((c) => `<option value="${c.id}" ${filter === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
  const formOptions = CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)} (${c.kind})</option>`).join('');
  const list = rows
    .map((row) => {
      const category = categoryById(row.category);
      const sign = category.kind === 'income' ? '+' : '-';
      return `<li>${chip(category)}
        <div class="row-main"><strong>${esc(row.note)}</strong><span>${shortDate(row.date)}</span></div>
        <strong class="${category.kind}">${sign}${money(row.amount)}</strong>
        <button type="button" class="delete-btn" data-delete="${row.id}" aria-label="Delete entry ${esc(row.note)}">Delete</button>
      </li>`;
    })
    .join('');
  return `
  <section class="page-head">
    <h2>The ledger</h2>
    <p>Every entry for ${HOUSEHOLD.monthLabel}, newest first. Add what you spent, delete what you mistyped, and take the month with you as a printout or a CSV file.</p>
  </section>
  <section class="card">
    <h3>Add an entry</h3>
    <form id="add-form" class="add-form">
      <label>Date <input type="date" name="date" value="2026-11-25" min="2026-11-01" max="2026-11-30" required></label>
      <label>Category <select name="category">${formOptions}</select></label>
      <label class="grow">What for <input type="text" name="note" placeholder="e.g. FreshMart weekly shop" required maxlength="80"></label>
      <label>Amount $ <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button type="submit">Add entry</button>
    </form>
  </section>
  <section class="card">
    <div class="ledger-tools">
      <label>Show <select id="filter-select"><option value="all" ${filter === 'all' ? 'selected' : ''}>All categories</option>${options}</select></label>
      <span class="ledger-sum">${rows.length} entries · ${money(outTotal)} out · ${money(inTotal)} in</span>
      <span class="ledger-actions">
        <button type="button" id="print-btn">Print / save PDF</button>
        <button type="button" id="csv-btn">Download CSV</button>
      </span>
    </div>
    <ul class="row-list ledger">${list || '<li class="empty">No entries in this category yet this month.</li>'}</ul>
  </section>`;
}

export function goalsView(book) {
  const cards = book.goals
    .map((goal) => {
      const pct = goal.target > 0 ? Math.min(100, (goal.saved / goal.target) * 100) : 0;
      return `<article class="cat-card goal-card">
        <h4>${esc(goal.name)}</h4>
        <p class="cat-note">${esc(goal.note)}</p>
        <p class="cat-figures"><strong>${money(goal.saved)}</strong> of ${money(goal.target)} · ${pct.toFixed(0)}% there</p>
        ${progressBar(goal.saved, goal.target)}
        <form class="limit-form" data-goal-form="${goal.id}">
          <label>Add $ <input type="number" name="amount" min="0.01" step="0.01" placeholder="25.00" required></label>
          <button type="submit">Add to goal</button>
        </form>
      </article>`;
    })
    .join('');
  const rules = HOUSE_RULES.map((rule) => `<article class="rule-card"><h4>${esc(rule.title)}</h4><p>${esc(rule.text)}</p></article>`).join('');
  return `
  <section class="page-head">
    <h2>Savings goals</h2>
    <p>Goals are paid like bills in this house: a little on every payday, before anything discretionary. Add a contribution whenever one lands.</p>
  </section>
  <section class="cat-grid">${cards}</section>
  <h3 class="section-title">The house rules we budget by</h3>
  <section class="cat-grid">${rules}</section>`;
}
