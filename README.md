# HomeLedger — a household budget book

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![HomeLedger rank](https://make.fun/badge/best-household-budget-site-20261126-1457/lugasprahara/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![HomeLedger reward](https://make.fun/badge/best-household-budget-site-20261126-1457/lugasprahara/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

HomeLedger is the budget book of one fictional household — the Alvarez
family — for November 2026. It is a static site with no build step and no
network calls: open `app/index.html` through any static server and the
whole book works, on a desktop or a phone.

## What is inside

- **Overview** — the month at a glance: money in, money out, what is left,
  the savings rate, a donut of spending by category, a bar chart of
  spending by week, the bills coming up, and the latest entries.
- **Budget & limits** — fourteen categories (3 income, 11 expense). Every
  expense category carries a monthly limit with a progress bar that turns
  amber near the edge and red past it, and the limit itself can be changed
  on the page.
- **Ledger** — every entry for the month, newest first. Add an entry,
  delete a mistyped one, filter by category, print the month or download
  it as CSV.
- **Savings goals** — four goals with progress bars and a contribution
  form, plus the house rules the family budgets by.

Entries, limits and goal contributions are kept in the browser's
localStorage, so the book survives a reload and never leaves the device.
The footer button resets the book to its November seed state.

## Running it

```sh
node serve.ts            # serves app/ at http://localhost:8080
node serve.ts --port 9000
```

Requires Node.js 22 or later; there is nothing to install.

## Handing it in

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's vendored `buildDossier`
(`vendor/makefun-frontend.ts`, the kit's copy, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — the page shell: header, navigation, footer
- `app/data.js` — the category book, seed ledger, bills, goals, house rules
- `app/store.js` — localStorage state and every sum the pages show
- `app/charts.js` — the SVG donut and week-by-week bar chart
- `app/views.js` — one render function per page
- `app/main.js` — the hash router and the wiring for every control
- `app/style.css` — the paper-ledger styling, phone layout, print rules
- `screenshots/` — renders of the running site (see `shots.json`)

## License

MIT — see `LICENSE`.
