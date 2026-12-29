import Link from "next/link";
import Icon from "@/components/Icon";

type Stop = { href: string; title: string };

/** A thin strip with the page before and the page after. It stays along the bottom on wide screens. */
export default function PrevNext({ label, prev, next }: { label: string; prev: Stop; next: Stop }) {
  const link = "flex min-w-0 items-center gap-2 rounded-md px-2 -mx-2 py-1 text-muted transition-colors hover:bg-accent/12 hover:text-accent";
  return (
    <nav aria-label={label} className="z-10 mt-auto flex h-9 items-center justify-between gap-8 bg-background px-4 shadow-[0_-1px_0_var(--border)] print:hidden sm:px-8 min-[900px]:sticky min-[900px]:bottom-0">
      <Link href={prev.href} rel="prev" title={prev.title} className={link}>
        <Icon name="left" className="size-4" />
        <span className="max-sm:sr-only">
          Previous<span className="sr-only">: {prev.title}</span>
        </span>
      </Link>
      <Link href={next.href} rel="next" className={`${link} justify-end font-semibold !text-foreground hover:!text-accent`}>
        <span className="font-normal text-muted">Next</span>
        <span className="truncate">{next.title}</span>
        <Icon name="right" className="size-4" />
      </Link>
    </nav>
  );
}
