// HomeLedger data: the category book, the seed ledger for November 2026,
// the bills the Alvarez household is watching, its savings goals and the
// house rules it budgets by. Everything the site shows on first run comes
// from this file; after that the household's own edits live in localStorage
// (see store.js).

export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  bookTitle: 'HomeLedger',
  monthLabel: 'November 2026',
  monthPrefix: '2026-11',
  motto: 'Every dollar, written down.',
};

export const CATEGORIES = [
  { id: 'salary', kind: 'income', name: 'Salary', color: '#1d7a4f', note: 'Wages that land on a schedule' },
  { id: 'side-income', kind: 'income', name: 'Side Income', color: '#3f9d63', note: 'Weekend work and one-off jobs' },
  { id: 'other-income', kind: 'income', name: 'Other Income', color: '#74b886', note: 'Cashback, refunds and small windfalls' },
  { id: 'housing', kind: 'expense', name: 'Housing & Rent', limit: 1500, color: '#8a5a2b', note: 'Rent and the roof over our heads' },
  { id: 'groceries', kind: 'expense', name: 'Groceries', limit: 650, color: '#2e9e5b', note: 'Weekly shops and the farmers market' },
  { id: 'utilities', kind: 'expense', name: 'Utilities', limit: 180, color: '#c98f1b', note: 'Electricity, water and heating' },
  { id: 'transport', kind: 'expense', name: 'Transport', limit: 160, color: '#3d6fb4', note: 'Fuel, parking and bus passes' },
  { id: 'dining', kind: 'expense', name: 'Dining Out', limit: 90, color: '#d1603d', note: 'Meals somebody else cooked' },
  { id: 'health', kind: 'expense', name: 'Health & Pharmacy', limit: 150, color: '#b4486e', note: 'Copays, prescriptions and remedies' },
  { id: 'kids', kind: 'expense', name: 'Kids & School', limit: 120, color: '#7a4fa3', note: 'Lunch credit, supplies and trips' },
  { id: 'home-garden', kind: 'expense', name: 'Home & Garden', limit: 100, color: '#5d8a3c', note: 'Repairs, bulbs, soil and tools' },
  { id: 'entertainment', kind: 'expense', name: 'Entertainment', limit: 80, color: '#2b7f8f', note: 'Films, games and days out' },
  { id: 'subscriptions', kind: 'expense', name: 'Subscriptions', limit: 30, color: '#64748b', note: 'The small monthly drip' },
  { id: 'personal', kind: 'expense', name: 'Personal Care', limit: 90, color: '#a3712c', note: 'Haircuts, toiletries and clothing basics' },
];

export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', category: 'salary', note: 'November salary — Daniel', amount: 4850.00 },
  { id: 't02', date: '2026-11-01', category: 'housing', note: 'November rent', amount: 1450.00 },
  { id: 't03', date: '2026-11-02', category: 'subscriptions', note: 'Music streaming', amount: 12.99 },
  { id: 't04', date: '2026-11-02', category: 'subscriptions', note: 'Cloud photo storage', amount: 9.99 },
  { id: 't05', date: '2026-11-03', category: 'utilities', note: 'Electricity bill', amount: 96.20 },
  { id: 't06', date: '2026-11-04', category: 'kids', note: 'School lunch credit', amount: 45.00 },
  { id: 't07', date: '2026-11-05', category: 'groceries', note: 'FreshMart weekly shop', amount: 148.35 },
  { id: 't08', date: '2026-11-06', category: 'transport', note: 'Fuel — family car', amount: 60.00 },
  { id: 't09', date: '2026-11-07', category: 'dining', note: "Pizza night at Tony's", amount: 54.80 },
  { id: 't10', date: '2026-11-08', category: 'transport', note: 'Bus passes for the kids', amount: 18.75 },
  { id: 't11', date: '2026-11-09', category: 'other-income', note: 'Card cashback payout', amount: 75.00 },
  { id: 't12', date: '2026-11-10', category: 'health', note: 'Pharmacy — vitamins and plasters', amount: 27.90 },
  { id: 't13', date: '2026-11-11', category: 'home-garden', note: 'Light bulbs and batteries', amount: 23.45 },
  { id: 't14', date: '2026-11-12', category: 'utilities', note: 'Water bill', amount: 48.60 },
  { id: 't15', date: '2026-11-12', category: 'groceries', note: 'FreshMart weekly shop', amount: 132.90 },
  { id: 't16', date: '2026-11-13', category: 'entertainment', note: 'Cinema tickets — family matinee', amount: 32.00 },
  { id: 't17', date: '2026-11-14', category: 'side-income', note: 'Weekend furniture repair jobs', amount: 320.00 },
  { id: 't18', date: '2026-11-15', category: 'kids', note: 'Art supplies for Maya', amount: 29.99 },
  { id: 't19', date: '2026-11-16', category: 'personal', note: 'Haircut — Daniel', amount: 34.50 },
  { id: 't20', date: '2026-11-17', category: 'health', note: 'Dental check-up copay', amount: 64.00 },
  { id: 't21', date: '2026-11-18', category: 'transport', note: 'Fuel and parking', amount: 42.50 },
  { id: 't22', date: '2026-11-19', category: 'groceries', note: 'Farmers market and top-up shop', amount: 121.45 },
  { id: 't23', date: '2026-11-20', category: 'home-garden', note: 'Garden hose and soil', amount: 56.30 },
  { id: 't24', date: '2026-11-21', category: 'dining', note: 'Lunch after the school play', amount: 38.40 },
  { id: 't25', date: '2026-11-22', category: 'entertainment', note: 'Board game rental', amount: 15.00 },
  { id: 't26', date: '2026-11-23', category: 'personal', note: 'Toiletries restock', amount: 28.00 },
  { id: 't27', date: '2026-11-24', category: 'groceries', note: 'FreshMart weekly shop', amount: 96.10 },
];

export const SEED_BILLS = [
  { id: 'b1', name: 'Internet — FiberLink', due: '2026-11-28', amount: 59.99 },
  { id: 'b2', name: 'Car insurance', due: '2026-12-01', amount: 112.00 },
  { id: 'b3', name: 'Electricity (estimated)', due: '2026-12-03', amount: 98.00 },
  { id: 'b4', name: 'School trip deposit', due: '2026-12-05', amount: 40.00 },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 6000, saved: 4250, note: 'Three months of essentials, untouched unless it is truly needed.' },
  { id: 'g2', name: 'Family trip to the coast', target: 1800, saved: 940, note: 'Four nights in June, train tickets included.' },
  { id: 'g3', name: 'New washing machine', target: 650, saved: 410, note: 'The old one rattles through every spin cycle.' },
  { id: 'g4', name: 'Holiday gifts', target: 500, saved: 275, note: 'So December never lands on a credit card.' },
];

export const HOUSE_RULES = [
  {
    title: 'Write it down the same day',
    text: 'A purchase that waits until Sunday to be recorded is a purchase that gets forgotten. The ledger takes twenty seconds per entry, while it is still in your head.',
  },
  {
    title: 'One over-limit colour is information, not failure',
    text: 'When a bar turns red the household does not panic — it looks at what happened, moves money from a calmer category, and writes the move down like any other decision.',
  },
  {
    title: 'Goals are paid like bills',
    text: 'On payday each goal gets its transfer before anything discretionary is spent. Money that waits to see what is left at month end is money that never gets saved.',
  },
  {
    title: 'The Friday ten-minute review',
    text: 'Every Friday the grown-ups scan the week together: what came in, what went out, which bill is next. Ten minutes a week is cheaper than one surprise a month.',
  },
];
