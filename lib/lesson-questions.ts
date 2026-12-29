import bank from "@/public/questions/bank.json";
import { bankHref } from "@/lib/routes";

/** Which exam questions belong with which lesson, by the concepts they are tagged with in the question bank. */
const concepts: Record<string, string[]> = {
  "economics-intro": ["Scarcity"],
  "needs-wants": ["Demand"],
  scarcity: ["Scarcity"],
  "micro-macro": ["Micro and macro"],
  utility: ["Marginal utility"],
  rationality: ["Opportunity cost", "PPF", "Sunk cost", "Budget constraint", "Marginal cost"],
  "demand-supply-laws": ["Demand", "Supply"],
  equilibrium: ["Equilibrium", "Demand and supply shifts", "Price ceiling", "Price floor", "Black market price"],
  "demand-elasticity": ["Price elasticity of demand", "Total revenue"],
  "supply-elasticity": ["Price elasticity of supply"],
  "b2c-b2b": ["B2B and B2C"],
  services: ["Services"],
  "org-buying": ["Buying process", "Vendor rating"],
  "b2b-situations": ["New task and rebuy"],
  "buying-dmu": ["Decision making unit"],
  "accounting-intro": ["Measurement principle", "Revenue recognition", "Management accounting"],
  assets: ["Fixed and current assets"],
  "accounting-equation": ["Accounting equation", "Securities premium"],
  "income-statement-basics": ["Net profit", "Gross profit", "Fixed and variable cost"],
  "timing-dividends": ["Accrual basis", "Prepaid expense", "Retained earnings"],
  "alpha-case": ["Accounting equation"],
  "balance-sheet-accounts": ["Balance sheet", "Fixed and current assets"],
  "inventory-valuation": ["FIFO and LIFO", "Weighted average", "COGS"],
  depreciation: ["Depreciation"],
  "financial-statements": ["Income statement", "Balance sheet", "Cash flow activities"],
  "statement-structure": ["Gross profit", "Trading account", "COGS", "Cash flow activities"],
  "transaction-impact": ["Cash from operations", "Accounting equation"],
  "liquidity-ratios": ["Current ratio", "Quick ratio", "Working capital"],
  "solvency-ratios": ["Debt to equity", "Interest coverage"],
  "efficiency-ratios": ["Inventory turnover", "Asset turnover", "Debtors turnover"],
  "profitability-ratios": ["Net profit margin", "ROE", "ROA", "DuPont"],
  "market-valuation-ratios": ["P/E ratio", "Dividend yield", "EPS"],
  "simplify-statements": ["EBITDA", "Operating expenses"],
  "ashok-leyland-case": ["EBITDA", "Net profit margin", "ROE", "Interest coverage", "Debt to equity"],
};

/** Runs while the pages are built, so the questions themselves never reach the lesson page. */
export function lessonQuestions(topicId: string): { count: number; href: string } | null {
  const wanted = concepts[topicId];
  if (!wanted) return null;
  const count = bank.units.filter((u) => u.c.some((c) => wanted.includes(c))).length;
  return count ? { count, href: bankHref({ concept: wanted.join("|") }) } : null;
}
