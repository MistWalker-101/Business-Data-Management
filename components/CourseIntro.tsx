// Facts below come from the official course page (linked at the bottom), paraphrased.
const COURSE_URL = "https://study.iitm.ac.in/ds/course_pages/BSMS2001.html";

const aims = [
  "Economics, business basics and the vocabulary that goes with them.",
  "Financial accounting, financial statements and how to analyse them, plus management accounting.",
  "The basics of MS Excel.",
  "The seven-step professional B2B selling process.",
  "Why negotiation matters in business.",
  "How organisations and their people handle service failure and recovery, in B2C and B2B markets.",
];

// `here`: the week is covered by the lessons on this site.
const weeks: { n: number; text: string; here?: boolean }[] = [
  { n: 1, text: "Economics basics and core concepts", here: true },
  { n: 2, text: "Demand, supply, curves and elasticity", here: true },
  { n: 3, text: "Business basics, B2C vs B2B, organisational buying, decision-making units and sales techniques", here: true },
  { n: 4, text: "Excel live sessions, from basics to advanced" },
  { n: 5, text: "Finance and accounts: accounting equation, balance sheet, income statement, case studies" },
  { n: 6, text: "Financial statements in depth: recording transactions, inventory, depreciation, cash flow" },
  { n: 7, text: "Financial statement analysis and ratios: liquidity, solvency, efficiency, profitability, valuation" },
  { n: 8, text: "Case study on financial statement analysis" },
  { n: 9, text: "Management accounting and how costs and profits are classified" },
  { n: 10, text: "The seven steps of B2B selling, from prospecting to after-sales" },
  { n: 11, text: "Negotiation: traps, conflict, KPI and dashboard ownership, data protection and trust" },
  { n: 12, text: "Service failure and recovery in B2C vs B2B" },
];

const instructors = [
  {
    name: "Dr. Ashwin J. Baliga",
    about:
      "Assistant Professor of Sales at IESEG School of Management (Paris campus). PhD in B2B marketing from IIT Madras; researches B2B service failure and recovery, among other topics.",
  },
  {
    name: "Prof. Siddharth Arora",
    about:
      "Associate Professor at The College of Westchester, School of Business (New York). Teaches finance, accounting, sales and business analytics, and spent about 20 years at CRISIL.",
  },
  {
    name: "Dr. Aaditya Chandel",
    about:
      "Research Scientist at IIT Madras, with a PhD from there and research experience at Auburn University (USA). Founder of QkRes Technologies and Research Service.",
  },
];

const detailsClass = "rounded-lg border border-border bg-background/40";
const summaryClass = "cursor-pointer select-none px-4 py-3 text-sm font-semibold";

export default function CourseIntro() {
  return (
    <section aria-labelledby="about-heading" className="space-y-5 rounded-xl border border-border bg-panel p-5 sm:p-6">
      <div>
        <h2 id="about-heading" className="font-mono text-xs uppercase tracking-wide text-accent">
          About the course
        </h2>
        <p className="mt-3 text-lg font-semibold">
          Business Data Management (BSMS2001) is a 4-credit, diploma-level course in the IIT Madras BS in Data Science
          and Applications. It has no prerequisites.
        </p>
        <p className="mt-2 text-muted">
          It gives people who work with data the business context around it: how markets and businesses behave, how
          companies keep and read their books, how B2B selling and negotiation work, and what happens when a service
          goes wrong.
        </p>
      </div>

      <div>
        <h3 className="text-sm font-semibold">What the course sets out to teach</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
          {aims.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-lg border-l-4 border-accent bg-background/40 p-4 text-sm">
        <span className="font-mono text-xs text-accent">ON THIS SITE </span>
        The first phase follows the opening weeks: economics foundations, demand and supply, and how businesses buy, up
        to the decision-making unit (lectures L1.1 to L3.6). Weeks 5 to 8 add finance and accounting: assets,
        liabilities, equity, double-entry recording, inventory, depreciation, the three financial statements, ratio
        analysis and the Ashok Leyland case study (lectures L5.1 to L8.1).
      </div>

      <div className="space-y-3">
        <details className={detailsClass}>
          <summary className={summaryClass}>12-week outline</summary>
          <ol className="space-y-2 px-4 pb-4 text-sm">
            {weeks.map((w) => (
              <li key={w.n} className="flex gap-3">
                <span className="w-14 shrink-0 font-mono text-xs leading-5 text-muted">Week {w.n}</span>
                <span className={`min-w-0 flex-1 ${w.here ? "text-foreground" : "text-muted"}`}>
                  {w.text}
                  {w.here && (
                    <span className="ml-2 whitespace-nowrap rounded border border-accent px-1.5 py-0.5 font-mono text-[10px] uppercase text-accent">
                      on this site
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </details>

        <details className={detailsClass}>
          <summary className={summaryClass}>Who teaches it</summary>
          <ul className="space-y-3 px-4 pb-4 text-sm">
            {instructors.map((i) => (
              <li key={i.name}>
                <p className="font-medium">{i.name}</p>
                <p className="text-muted">{i.about}</p>
              </li>
            ))}
          </ul>
        </details>

        <details className={detailsClass}>
          <summary className={summaryClass}>How it is assessed</summary>
          <p className="px-4 pb-4 text-sm text-muted">
            Twelve weeks of coursework with a weekly online assignment, two in-person invigilated quizzes and one
            in-person invigilated end-term exam. Check the IIT Madras academics pages for weightings.
          </p>
        </details>
      </div>

      <p className="text-xs text-muted">
        Source:{" "}
        <a href={COURSE_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline">
          official course page
        </a>
        . This site is an unofficial study aid.
      </p>
    </section>
  );
}
