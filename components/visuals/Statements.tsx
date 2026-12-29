"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { rs } from "@/lib/money";
import { balance } from "@/lib/rohan";
import { Choice, Slide } from "./kit";

type Line = { label: string; value: number; part?: boolean; mark?: boolean };

const TABS = [
  { id: "profit", label: "Trading, profit and loss" },
  { id: "balance", label: "Balance sheet" },
  { id: "cash", label: "Cash flow" },
] as const;

const num = (n: number) => (n < 0 ? `(${(-n).toLocaleString("en-IN")})` : n.toLocaleString("en-IN"));

/** One side of an account. `mark` lines are the figures that travel to another statement. */
function Side({ name, lines, total }: { name: string; lines: Line[]; total: number }) {
  return (
    <div className="flex flex-col border-border not-first:max-sm:border-t sm:not-first:border-l">
      <h4 className="border-b border-border bg-background px-3 py-1.5 font-semibold">{name}</h4>
      <ul className="flex-1 px-3 py-2">
        {lines.map((l) => (
          <li key={l.label} className={`flex justify-between gap-3 py-0.5 ${l.part ? "pl-4 text-muted" : ""} ${l.mark ? "-mx-1.5 rounded bg-thread/30 px-1.5 font-semibold" : ""}`}>
            {l.label} <span>{num(l.value)}</span>
          </li>
        ))}
      </ul>
      <p className="flex justify-between gap-3 border-t border-border px-3 py-1.5 font-semibold">
        Total <span>{num(total)}</span>
      </p>
    </div>
  );
}

function Account({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title}>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <div className="grid overflow-hidden rounded-lg border border-border tabular-nums sm:grid-cols-2">{children}</div>
    </section>
  );
}

/** Rohan's statements in the two-sided format of the lesson. The stock left over is the reader's choice. */
export default function Statements() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("profit");
  const [stock, setStock] = useState(8000);

  const cash = balance("Cash");
  const equipment = balance("Equipment");
  const bought = balance("Raw materials");
  const rent = balance("Rent");
  const drawings = balance("Drawings");
  const capital = -balance("Capital");
  const loan = -balance("SBI loan");
  const supplier = -balance("Supplier A");
  const sales = -balance("Sales");

  const gross = sales + stock - bought;
  const net = gross - rent;
  const closing = capital + net - drawings;
  const activities = [
    { name: "Operating", lines: [["Cash from sales", sales], ["Rent paid", -rent]] },
    { name: "Investing", lines: [["Equipment bought", -equipment]] },
    { name: "Financing", lines: [["Capital put in", capital], ["Loan from SBI", loan], ["Drawings", -drawings]] },
  ] as { name: string; lines: [string, number][] }[];

  return (
    <div className="space-y-6">
      <div className="grid items-end gap-x-10 gap-y-4 lg:grid-cols-[auto_minmax(0,1fr)]">
        <Choice label="Statement" options={TABS} value={tab} onChange={setTab} />
        <Slide label="Fruit left at the end (your choice)" min={0} max={10000} step={500} value={stock} show={rs(stock)} onChange={setStock} />
      </div>
      <p className="text-muted">
        The lecture does not say how much of the ₹10,000 of fruit is left, so ₹8,000 is only an example. Move it and the profit and the balance sheet change together, while the cash does not. Depreciation is left out to keep it short.
      </p>

      {tab === "profit" && (
        <div className="space-y-5">
          <Account title="Trading account">
            <Side
              name="Debit (direct expenses)"
              total={Math.max(sales + stock, bought)}
              lines={[{ label: "To Purchases", value: bought }, ...(gross >= 0 ? [{ label: "To Gross profit c/d", value: gross, mark: true }] : [])]}
            />
            <Side
              name="Credit (direct income)"
              total={Math.max(sales + stock, bought)}
              lines={[{ label: "By Sales", value: sales }, { label: "By Closing stock", value: stock }]}
            />
          </Account>
          <Account title="Profit and loss account">
            <Side
              name="Debit (indirect expenses)"
              total={Math.max(gross, rent)}
              lines={[{ label: "To Rent", value: rent }, ...(net > 0 ? [{ label: "To Net profit", value: net, mark: true }] : [])]}
            />
            <Side
              name="Credit (indirect income)"
              total={Math.max(gross, rent)}
              lines={[{ label: "By Gross profit b/d", value: gross, mark: true }, ...(net < 0 ? [{ label: "By Net loss", value: -net, mark: true }] : [])]}
            />
          </Account>
          <p className="text-lg">
            {net >= 0 ? "Net profit" : "Net loss"} of <b>{rs(Math.abs(net))}</b>. It moves to the balance sheet, because it belongs to the owner.
          </p>
        </div>
      )}

      {tab === "balance" && (
        <div className="space-y-5">
          <Account title="Balance sheet">
            <Side
              name="Capital and liabilities (sources of funds)"
              total={closing + loan + supplier}
              lines={[
                { label: "Capital", value: capital },
                { label: net >= 0 ? "Add net profit" : "Less net loss", value: net, mark: true },
                { label: "Less drawings", value: -drawings },
                { label: "Owner's equity", value: closing, part: true },
                { label: "SBI loan", value: loan },
                { label: "Supplier A", value: supplier },
              ]}
            />
            <Side
              name="Assets (application of funds)"
              total={equipment + stock + cash}
              lines={[
                { label: "Equipment", value: equipment },
                { label: "Closing stock", value: stock },
                { label: "Cash", value: cash, mark: true },
              ]}
            />
          </Account>
          <p className="flex items-center gap-2 text-lg">
            <Icon name="check" className="text-good" /> Both sides come to <b>{rs(equipment + stock + cash)}</b>. The indented line is a subtotal of the three above it.
          </p>
        </div>
      )}

      {tab === "cash" && (
        <div className="space-y-4 tabular-nums">
          <div className="overflow-hidden rounded-lg border border-border">
            {activities.map((a) => (
              <div key={a.name} className="border-b border-border">
                <h3 className="bg-background px-3 py-1.5 font-semibold">{a.name} activities</h3>
                <ul className="px-3 py-2">
                  {a.lines.map(([label, v]) => (
                    <li key={label} className="flex justify-between gap-3 py-0.5">
                      {label} <span>{num(v)}</span>
                    </li>
                  ))}
                </ul>
                <p className="flex justify-between gap-3 px-3 pb-2 font-semibold">
                  Net {a.name.toLowerCase()} cash <span>{num(a.lines.reduce((n, [, v]) => n + v, 0))}</span>
                </p>
              </div>
            ))}
            <p className="flex justify-between gap-3 bg-thread/30 px-3 py-2 font-semibold">
              Net change in cash <span>{num(activities.flatMap((a) => a.lines).reduce((n, [, v]) => n + v, 0))}</span>
            </p>
          </div>
          <p className="text-lg">
            Brackets mean money going out. The last line equals the cash on the balance sheet, <b>{rs(cash)}</b>. The fruit bought on credit is missing here because no cash was paid for it.
          </p>
        </div>
      )}
    </div>
  );
}
