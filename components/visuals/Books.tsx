"use client";

import { useState } from "react";
import { rs } from "@/lib/money";
import { accounts, balance, entries } from "@/lib/rohan";
import { Stepper } from "./kit";

const num = (n: number) => n.toLocaleString("en-IN");
const head = "border-b border-border px-3 py-2 text-left font-semibold";

/** Journal, ledger and trial balance for the seven transactions, in the usual formats. */
export default function Books() {
  const [at, setAt] = useState(0);
  const done = at === entries.length;
  const e = entries[Math.min(at, entries.length - 1)];
  const shown = entries.slice(0, at + 1);
  const total = accounts.reduce((n, a) => n + Math.max(0, balance(a)), 0);

  return (
    <div className="space-y-6">
      <Stepper count={entries.length + 1} at={at} onGo={setAt} last="Trial balance" />

      {done ? (
        <div aria-live="polite">
          <h3 className="text-xl font-semibold">Trial balance</h3>
          <p className="mb-3 text-muted">The closing balance of every ledger account, debits on one side and credits on the other. The totals agree, so the entries add up.</p>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full tabular-nums">
              <thead className="bg-background">
                <tr>
                  <th className={head}>Account</th>
                  <th className={`${head} text-right`}>Debit (₹)</th>
                  <th className={`${head} text-right`}>Credit (₹)</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((a) => {
                  const b = balance(a);
                  return (
                    <tr key={a} className="border-b border-border">
                      <td className="px-3 py-1.5">{a}</td>
                      <td className="px-3 py-1.5 text-right">{b > 0 ? num(b) : ""}</td>
                      <td className="px-3 py-1.5 text-right">{b < 0 ? num(-b) : ""}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-thread/25 font-semibold">
                  <td className="px-3 py-2">Total</td>
                  <td className="px-3 py-2 text-right">{num(total)}</td>
                  <td className="px-3 py-2 text-right">{num(accounts.reduce((n, a) => n + Math.max(0, -balance(a)), 0))}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      ) : (
        <div aria-live="polite">
          <h3 className="text-xl font-semibold leading-snug">
            {at + 1}. {e.text}
          </h3>
          <p className="mb-3 mt-1">{e.why}</p>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full tabular-nums">
              <caption className="border-b border-border bg-background px-3 py-2 text-left font-semibold">Journal entry</caption>
              <thead className="sr-only">
                <tr>
                  <th>Account</th>
                  <th>Debit (₹)</th>
                  <th>Credit (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-3 pt-2">{e.dr} A/c <span className="float-right">Dr.</span></td>
                  <td className="w-28 px-3 pt-2 text-right font-semibold">{num(e.amount)}</td>
                  <td className="w-28 border-l border-border px-3 pt-2" />
                </tr>
                <tr>
                  <td className="px-3 pb-2 pl-10">To {e.cr} A/c</td>
                  <td className="px-3 pb-2" />
                  <td className="border-l border-border px-3 pb-2 text-right font-semibold">{num(e.amount)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div>
        <h3 className="mb-2 text-xl font-semibold">Ledger{done ? ", balanced" : ""}</h3>
        <ul className="grid items-start gap-3 md:grid-cols-2">
          {accounts
            .filter((a) => shown.some((s) => s.dr === a || s.cr === a))
            .map((a) => {
              const fresh = !done && (e.dr === a || e.cr === a);
              const b = balance(a, at + 1);
              const side = (mine: "dr" | "cr", other: "dr" | "cr", word: string) => (
                <ul className={`min-h-14 px-2.5 py-1.5 ${mine === "cr" ? "border-l border-border" : ""}`}>
                  {shown.map((s, i) =>
                    s[mine] === a ? (
                      <li key={i} className={`flex justify-between gap-1.5 py-0.5 text-sm leading-5 ${!done && i === at ? "font-semibold text-accent" : ""}`}>
                        <span className="min-w-0">
                          {word} {s[other]}
                        </span>
                        {num(s.amount)}
                      </li>
                    ) : null,
                  )}
                </ul>
              );
              return (
                <li key={a} className={`overflow-hidden rounded-lg border bg-panel tabular-nums ${fresh ? "border-accent ring-1 ring-accent" : "border-border"}`}>
                  <h4 className="flex justify-between bg-background px-2.5 py-1.5 font-semibold">
                    <span className="text-sm font-normal text-muted">Dr.</span> {a} A/c <span className="text-sm font-normal text-muted">Cr.</span>
                  </h4>
                  <div className="grid grid-cols-2 border-y border-border">
                    {side("dr", "cr", "To")}
                    {side("cr", "dr", "By")}
                  </div>
                  <p className="px-2.5 py-1 text-sm">
                    Balance <b>{rs(Math.abs(b))}</b> {b >= 0 ? "Dr." : "Cr."}
                  </p>
                </li>
              );
            })}
        </ul>
      </div>
    </div>
  );
}
