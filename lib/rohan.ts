/** Rohan Juice Stall's seven transactions, as given in the double-entry lesson (lib/content.ts). */
export type Entry = { text: string; dr: string; cr: string; amount: number; why: string };

export const entries: Entry[] = [
  { text: "Rohan invests ₹50,000 as capital.", dr: "Cash", cr: "Capital", amount: 50000, why: "Cash comes in, so debit it. Rohan is the giver, so credit his capital." },
  { text: "He takes a ₹10,000 loan from SBI.", dr: "Cash", cr: "SBI loan", amount: 10000, why: "Cash comes in, so debit it. SBI is the giver, so credit SBI." },
  { text: "He buys equipment for ₹15,000 cash.", dr: "Equipment", cr: "Cash", amount: 15000, why: "Equipment comes in, so debit it. Cash goes out, so credit it." },
  { text: "He buys ₹10,000 of fruit on credit from supplier A.", dr: "Raw materials", cr: "Supplier A", amount: 10000, why: "Fruit comes in, so debit it. Supplier A is the giver, so credit them. No cash has moved." },
  { text: "He earns ₹14,500 of sales in cash.", dr: "Cash", cr: "Sales", amount: 14500, why: "Cash comes in, so debit it. Sales are income, so credit them." },
  { text: "He pays ₹10,000 rent in cash.", dr: "Rent", cr: "Cash", amount: 10000, why: "Rent is an expense, so debit it. Cash goes out, so credit it." },
  { text: "He takes ₹3,000 for personal use.", dr: "Drawings", cr: "Cash", amount: 3000, why: "Rohan is the receiver, so debit his drawings. Cash goes out, so credit it. This is not an expense." },
];

export const accounts = [...new Set(entries.flatMap((e) => [e.dr, e.cr]))];

/** Debits minus credits after the first `n` entries. Negative means a credit balance. */
export const balance = (account: string, n = entries.length) =>
  entries.slice(0, n).reduce((t, e) => t + (e.dr === account ? e.amount : 0) - (e.cr === account ? e.amount : 0), 0);
