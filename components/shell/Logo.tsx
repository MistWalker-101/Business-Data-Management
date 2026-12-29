/** The mark of the site: two crossing lines and the point where they meet. The same drawing as app/icon.svg, without its tile. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="10 10 44 44" aria-hidden="true" className={className}>
      <g strokeWidth="8" strokeLinecap="round">
        <path d="M16 16 48 48" stroke="var(--cover-ink)" />
        <path d="M16 48 48 16" stroke="var(--thread)" />
      </g>
      <circle cx="32" cy="32" r="11" fill="var(--cover)" />
      <circle cx="32" cy="32" r="6.5" fill="var(--cover-ink)" />
    </svg>
  );
}
