/**
 * One picture per lesson, keyed by lesson id: graphs, flows and worked formats. They only add to the notes in
 * lib/content.ts. Every number here is in that lesson's notes; where a reader can move one, the lab starts from the
 * lecture's value. Anything the lecture does not give is said to be an example in the picture itself.
 */
export type Bar = { label: string; value: number; text: string; strong?: boolean };
export type BarGroup = { title?: string; bars: Bar[] };
export type Move = { text: string; assets: [string, number][]; liabilities: [string, number][]; equity: [string, number][] };
export type RatioKind = "liquidity" | "solvency" | "efficiency" | "profitability" | "market";
export type Event = { name: string; income: [string, number][]; balance: [string, number][]; cash: [string, number][]; note: string };

export type Visual = { title: string; caption?: string } & (
  | { kind: "bars"; groups: BarGroup[] }
  | { kind: "split"; rows: { label: string; total: string; parts: { label: string; value: number; text: string }[] }[] }
  | { kind: "bridge"; steps: { label: string; to: number; total?: boolean }[] }
  | { kind: "chains"; rows: { label: string; stops: string[]; note: string }[] }
  | { kind: "timeline"; stops: { when: string; what: string; record: string }[] }
  | { kind: "equation"; moves: Move[] }
  | { kind: "ratio"; ratio: RatioKind }
  | { kind: "trace"; events: Event[] }
  | { kind: "sellers" | "loop" | "demand" | "supply" | "situations" | "rent" | "inventory" | "depreciation" | "books" | "statements" }
);

export const visuals: Record<string, Visual> = {
  "micro-macro": { kind: "loop", title: "Households and firms need each other", caption: "Micro looks at one box at a time. Macro looks at the whole loop at once." },
  markets: { kind: "sellers", title: "How many sellers are there?", caption: "The fewer the sellers, the more say they have over the price." },
  "demand-supply-laws": { kind: "demand", title: "The ice cream demand curve", caption: "The lecture's demand schedule, as a table and as a graph. Move the price and watch both." },
  "supply-elasticity": { kind: "supply", title: "Five shapes of supply", caption: "The flatter the line, the more sellers react to a change in price. The lines show the shape only, not real data." },
  "business-basics": {
    kind: "bars",
    title: "Which segment would you target?",
    caption: "The survey of 10,000 students. The longest bar is the biggest segment.",
    groups: [
      {
        bars: [
          { label: "South Indian", value: 35, text: "35%, 3,500 students", strong: true },
          { label: "North Indian", value: 25, text: "25%" },
          { label: "Chinese", value: 20, text: "20%" },
          { label: "Continental", value: 20, text: "20%" },
        ],
      },
    ],
  },
  "b2c-b2b": {
    kind: "chains",
    title: "How far does the product travel?",
    rows: [
      { label: "B2C", stops: ["Manufacturer", "Distributor", "Wholesaler", "Retailer", "Customer"], note: "Long. Bisleri sells the bottle for ₹10, you pay ₹20, and the three in between share the difference." },
      { label: "B2B, direct", stops: ["Manufacturer", "Business"], note: "Short. Two entities, nobody in between." },
      { label: "B2B, one step", stops: ["Manufacturer", "Distributor", "Business"], note: "Three at most. Caterpillar sells this way." },
    ],
  },
  "org-buying": {
    kind: "bars",
    title: "The cheapest laptop did not win",
    caption: "Price and weighted score for the 250 laptops. Dell is neither the cheapest nor the dearest, but it scores highest.",
    groups: [
      {
        title: "Price per laptop",
        bars: [
          { label: "HP", value: 65000, text: "₹65,000" },
          { label: "Lenovo", value: 69500, text: "₹69,500" },
          { label: "Dell", value: 72000, text: "₹72,000", strong: true },
          { label: "Apple", value: 80000, text: "₹80,000" },
        ],
      },
      {
        title: "Weighted score out of 5",
        bars: [
          { label: "HP", value: 4.2, text: "4.2" },
          { label: "Lenovo", value: 4.3, text: "4.3" },
          { label: "Dell", value: 4.5, text: "4.5", strong: true },
          { label: "Apple", value: 4.1, text: "4.1" },
        ],
      },
    ],
  },
  "b2b-situations": { kind: "situations", title: "How many of the 8 steps do you need?" },
  "accounting-intro": {
    kind: "timeline",
    title: "When does it count?",
    caption: "The headphone sale. Cash moves in November and December, but the sale and its cost both belong to October.",
    stops: [
      { when: "October", what: "Headphones delivered", record: "Sale recorded here, and the commission too" },
      { when: "November", what: "Commission paid", record: "Only cash moves" },
      { when: "December", what: "Customer pays", record: "Only cash moves" },
    ],
  },
  "accounting-equation": {
    kind: "equation",
    title: "Watch the two sides stay equal",
    moves: [
      { text: "The founder invests ₹50,000 cash.", assets: [["Cash", 50000]], liabilities: [], equity: [["Capital", 50000]] },
      { text: "Servers worth ₹10,000 are bought on credit.", assets: [["Servers", 10000]], liabilities: [["Owed to vendor", 10000]], equity: [] },
      { text: "₹4,000 cash is paid to the vendor.", assets: [["Cash", -4000]], liabilities: [["Owed to vendor", -4000]], equity: [] },
    ],
  },
  "income-statement-basics": {
    kind: "split",
    title: "Bigger sales, smaller profit",
    caption: "Each bar is a company's whole revenue. What the expenses leave is the profit.",
    rows: [
      { label: "Company A", total: "₹1,00,000", parts: [{ label: "Expenses", value: 50000, text: "₹50,000" }, { label: "Profit", value: 50000, text: "₹50,000" }] },
      { label: "Company B", total: "₹1,50,000", parts: [{ label: "Expenses", value: 120000, text: "₹1,20,000" }, { label: "Profit", value: 30000, text: "₹30,000" }] },
    ],
  },
  "timing-dividends": { kind: "rent", title: "A week of rent, day by day", caption: "Rent is ₹300 a day. The expense grows the same way whether or not it has been paid." },
  "alpha-case": {
    kind: "equation",
    title: "Alpha's seven transactions, one at a time",
    moves: [
      { text: "Pays ₹6,000 cash for six months of insurance.", assets: [["Cash", -6000], ["Prepaid insurance", 6000]], liabilities: [], equity: [] },
      { text: "Delivers a ₹20,000 project: ₹5,000 now, ₹15,000 later.", assets: [["Cash", 5000], ["Receivables", 15000]], liabilities: [], equity: [["Sale", 20000]] },
      { text: "Buys ₹3,000 of supplies on credit.", assets: [["Inventory", 3000]], liabilities: [["Accounts payable", 3000]], equity: [] },
      { text: "Pays ₹2,000 cash for a Google ad campaign.", assets: [["Cash", -2000]], liabilities: [], equity: [["Ad expense", -2000]] },
      { text: "Employees earn ₹8,000, to be paid next month.", assets: [], liabilities: [["Salaries payable", 8000]], equity: [["Salary expense", -8000]] },
      { text: "A client who owes ₹1,000 goes bankrupt.", assets: [["Receivables", -1000]], liabilities: [], equity: [["Bad debt", -1000]] },
      { text: "The founders take ₹4,000 as a dividend.", assets: [["Cash", -4000]], liabilities: [], equity: [["Dividend", -4000]] },
    ],
  },
  "types-of-accounts": {
    kind: "bars",
    title: "What Rohan's stall owns",
    caption: "The asset accounts the lecture puts an amount on. Each one is a separate bucket.",
    groups: [
      {
        bars: [
          { label: "Cash", value: 20000, text: "₹20,000" },
          { label: "Equipment", value: 15000, text: "₹15,000" },
          { label: "Inventory", value: 10000, text: "₹10,000" },
          { label: "Receivables", value: 3000, text: "₹3,000" },
        ],
      },
    ],
  },
  "double-entry": { kind: "books", title: "Keep Rohan's books", caption: "Step through the seven transactions. Each one is written in the journal, then posted to two ledger accounts." },
  "inventory-valuation": { kind: "inventory", title: "Which units were sold?", caption: "Each block is 10 units. The rule decides which blocks leave the shelf first." },
  depreciation: { kind: "depreciation", title: "Two ways a machine loses value", caption: "The lecture's two machines. Straight line loses the same amount each year. Written down value loses more at first." },
  "financial-statements": {
    kind: "chains",
    title: "From one sale to three statements",
    rows: [
      { label: "Every day", stops: ["Transaction", "Journal", "Ledger"], note: "Write each event down once, then sort it into its accounts." },
      { label: "At the end", stops: ["Ledger", "Trial balance", "Income statement", "Balance sheet", "Cash flow"], note: "Check that both sides agree, then build the three statements in this order. The profit goes on to the balance sheet, and the cash flow uses both." },
    ],
  },
  "statement-structure": { kind: "statements", title: "Where every entry goes", caption: "Pick one of Rohan's seven transactions and follow it from the journal to the ledger, the three statements and the ratios." },
  "transaction-impact": {
    kind: "trace",
    title: "Follow one event through all three",
    events: [
      {
        name: "Sell stock for cash",
        income: [["Sales", 10000], ["Cost of the stock", -4000], ["Profit", 6000]],
        balance: [["Cash", 10000], ["Inventory", -4000], ["Equity", 6000]],
        cash: [["Operating", 10000]],
        note: "Assets rise by 6,000 and equity rises by 6,000.",
      },
      {
        name: "Pay last month's bill",
        income: [],
        balance: [["Cash", -5000], ["Outstanding expense", -5000]],
        cash: [["Operating", -5000]],
        note: "The expense was already recorded last month. Assets and liabilities both fall by 5,000.",
      },
      {
        name: "Buy equipment",
        income: [],
        balance: [["Cash", -120000], ["Equipment", 120000]],
        cash: [["Investing", -120000]],
        note: "One asset turns into another, so total assets stay the same.",
      },
      {
        name: "Owner invests",
        income: [],
        balance: [["Cash", 200000], ["Equity", 200000]],
        cash: [["Financing", 200000]],
        note: "Assets and equity both rise by 2,00,000.",
      },
    ],
  },
  "analysis-overview": {
    kind: "bars",
    title: "Better than last year, behind the rival",
    caption: "Net margin on sales of ₹100.",
    groups: [
      {
        bars: [
          { label: "Last year", value: 8, text: "8%" },
          { label: "This year", value: 10, text: "10%", strong: true },
          { label: "Competitor", value: 12, text: "12%" },
        ],
      },
    ],
  },
  "ratio-basics": {
    kind: "bars",
    title: "150 km says little, 15 km a litre says a lot",
    caption: "Per litre, two cars can be compared whatever distance they covered.",
    groups: [{ bars: [{ label: "This car", value: 15, text: "15 km a litre", strong: true }, { label: "Another car", value: 12, text: "12 km a litre" }] }],
  },
  "liquidity-ratios": { kind: "ratio", ratio: "liquidity", title: "Can it pay what is due soon?", caption: "Starts from the worked example, in ₹ lakh." },
  "solvency-ratios": { kind: "ratio", ratio: "solvency", title: "Is it borrowing too much?", caption: "Starts from the worked example, in ₹ crore." },
  "efficiency-ratios": { kind: "ratio", ratio: "efficiency", title: "How long until customers pay?", caption: "Starts from the worked example. Bring debtors down to ₹10 and the wait halves." },
  "profitability-ratios": { kind: "ratio", ratio: "profitability", title: "How much does each rupee earn?", caption: "Company X's sales and profit, in ₹ lakh. Its assets and equity are example values." },
  "market-valuation-ratios": { kind: "ratio", ratio: "market", title: "What is one share worth?", caption: "Starts from the lecture's figures for earnings per share and dividend yield." },
  "simplify-statements": {
    kind: "bridge",
    title: "From revenue down to profit",
    caption: "The worked example. Each bar starts where the one above it stopped.",
    steps: [
      { label: "Revenue", to: 1000, total: true },
      { label: "Operating expenses", to: 200 },
      { label: "EBITDA", to: 200, total: true },
      { label: "Depreciation", to: 150 },
      { label: "Interest", to: 120 },
      { label: "Net tax", to: 90 },
      { label: "PAT", to: 90, total: true },
    ],
  },
  "ashok-leyland-case": {
    kind: "bars",
    title: "Ashok Leyland against its past and its rivals",
    caption: "Only the ratios where the lecture gives a clear figure to compare with.",
    groups: [
      { title: "Net profit margin", bars: [{ label: "FY2025", value: 8.52, text: "8.52%", strong: true }, { label: "FY2024", value: 6.82, text: "6.82%" }, { label: "Industry", value: 6.5, text: "6.5%" }] },
      { title: "Return on equity", bars: [{ label: "FY2025", value: 28.68, text: "28.68%", strong: true }, { label: "Industry", value: 18, text: "18%" }] },
      { title: "Debt-equity (lower is safer)", bars: [{ label: "FY2025", value: 0.12, text: "0.12", strong: true }, { label: "FY2024", value: 0.26, text: "about 0.26" }, { label: "Industry", value: 0.5, text: "about 0.5" }] },
      { title: "Interest coverage (times)", bars: [{ label: "FY2025", value: 22.7, text: "about 22.7", strong: true }, { label: "FY2024", value: 18.5, text: "about 18.5" }] },
      { title: "Debtors turnover (times)", bars: [{ label: "FY2025", value: 12, text: "about 12", strong: true }, { label: "FY2024", value: 10, text: "10" }] },
      { title: "Current ratio", bars: [{ label: "FY2025", value: 1.65, text: "about 1.65", strong: true }, { label: "FY2024", value: 1.1, text: "1.1" }] },
    ],
  },
};
