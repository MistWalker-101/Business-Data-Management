import Link from "next/link";
import { btn, btnPrimary } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="m-auto max-w-xl px-4 py-20 text-center">
      <h1 className="font-display text-4xl sm:text-5xl">That page isn&apos;t here</h1>
      <p className="mt-4 text-lg text-muted">
        The lesson or page you were looking for doesn&apos;t exist. Pick a week from the top bar, or head back to the
        welcome page.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className={btnPrimary}>
          Back to welcome
        </Link>
        <Link href="/flashcards" className={btn}>
          Flashcards
        </Link>
      </div>
    </section>
  );
}
