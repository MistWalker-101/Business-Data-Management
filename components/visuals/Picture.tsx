import { panel } from "@/components/ui";
import type { Visual } from "@/lib/visuals";
import Books from "./Books";
import { Bars, Bridge, Chains, Loop, Sellers, Split, Timeline } from "./Charts";
import { Demand, Depreciation, Supply } from "./Curves";
import { Equation, Trace } from "./Equation";
import Journey from "./Journey";
import { Inventory, RatioLab, Rent, Situations } from "./Labs";
import Statements from "./Statements";

function Body({ v }: { v: Visual }) {
  switch (v.kind) {
    case "bars":
      return <Bars groups={v.groups} />;
    case "split":
      return <Split rows={v.rows} />;
    case "bridge":
      return <Bridge steps={v.steps} />;
    case "chains":
      return <Chains rows={v.rows} />;
    case "timeline":
      return <Timeline stops={v.stops} />;
    case "equation":
      return <Equation moves={v.moves} />;
    case "ratio":
      return <RatioLab ratio={v.ratio} />;
    case "trace":
      return <Trace events={v.events} />;
    case "sellers":
      return <Sellers />;
    case "loop":
      return <Loop />;
    case "demand":
      return <Demand />;
    case "supply":
      return <Supply />;
    case "situations":
      return <Situations />;
    case "rent":
      return <Rent />;
    case "inventory":
      return <Inventory />;
    case "depreciation":
      return <Depreciation />;
    case "books":
      return <Books />;
    case "statements":
      return (
        <>
          <Journey />
          <h3 className="mb-1 mt-9 border-t border-border pt-7 text-2xl font-semibold">All seven entries, in the three statements</h3>
          <p className="mb-5 text-muted">The same amounts, added up in the format the lesson uses.</p>
          <Statements />
        </>
      );
  }
}

/** The picture for one lesson (data in lib/visuals.ts). */
export default function Picture({ v }: { v: Visual }) {
  return (
    <section id="picture" aria-labelledby="h-picture" className="scroll-mt-20">
      <h2 id="h-picture" className="font-display text-2xl sm:text-3xl">
        {v.title}
      </h2>
      {v.caption && <p className="mt-2 max-w-[70ch] text-lg text-muted">{v.caption}</p>}
      <div className={`${panel} ui mt-4 p-4 sm:p-6`}>
        <Body v={v} />
      </div>
    </section>
  );
}
