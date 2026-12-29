import Particles from "@/components/Particles";

/** The last thing on every page: loose dots that settle into the creator's name. */
export default function Credit() {
  return (
    <footer className="on-cover overflow-hidden bg-cover-deep text-cover-ink max-[899px]:pb-14 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-10 px-4 sm:px-8">
        <p className="flex items-center gap-4 text-lg">
          Created by
          <Particles
            text="Jashvanth J"
            step={1.7}
            size={0.8}
            className="h-24 w-[17.5rem] font-display text-[3rem] leading-none"
            fallback={<span className="block pt-6">Jashvanth J</span>}
          />
        </p>
        <p className="py-4 text-cover-soft max-sm:pt-0">An unofficial study aid, not affiliated with or endorsed by IIT Madras.</p>
      </div>
    </footer>
  );
}
