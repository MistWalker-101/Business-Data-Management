import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold">That page isn&apos;t here</h1>
      <p className="mt-3 text-muted">
        The lesson or page you were looking for doesn&apos;t exist. Pick a lesson from the side bar, or head back to the
        welcome page.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
        <Link href="/" className="rounded-md bg-foreground px-4 py-2 font-medium text-background hover:opacity-90">
          Back to welcome
        </Link>
        <Link href="/flashcards" className="rounded-md border border-border px-4 py-2 font-medium hover:bg-border/60">
          Flashcards
        </Link>
      </div>
    </section>
  );
}
