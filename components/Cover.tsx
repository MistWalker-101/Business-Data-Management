import { page } from "@/components/ui";

/**
 * The red page header. It has the colour of the top bar and hangs from it without a line between them; its corners
 * are in globals.css (.cover).
 */
export default function Cover({ children }: { children: React.ReactNode }) {
  return (
    <header className="cover on-cover relative bg-cover text-cover-ink">
      <div className={`${page} py-8 sm:py-10`}>{children}</div>
    </header>
  );
}
