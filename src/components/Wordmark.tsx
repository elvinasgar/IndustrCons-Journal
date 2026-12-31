import Link from "next/link";

/** A geometric mark: a cobalt arc over an orange module, on a graph-paper square. */
export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect x="0.5" y="0.5" width="39" height="39" fill="none" stroke="currentColor" strokeOpacity="0.25" />
      <path d="M4 28 A16 16 0 0 1 36 12" fill="none" stroke="var(--cobalt)" strokeWidth="3" />
      <rect x="10" y="18" width="7" height="16" fill="currentColor" />
      <rect x="19" y="10" width="7" height="24" fill="var(--accent)" />
      <rect x="28" y="22" width="4" height="12" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="IndustrCons Journal — home">
      <Mark className="h-9 w-9 transition-transform duration-500 group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-extrabold tracking-tight">
          Industr<span className="text-accent">Cons</span>
        </span>
        {!compact && (
          <span className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted">
            Journal · Independent
          </span>
        )}
      </span>
    </Link>
  );
}
