export function PageHero({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-rule">
      <div className="blueprint-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-20 md:px-10 md:pt-28">
        <p className="rise font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{kicker}</p>
        <h1 className="rise rise-delay-1 display-tight mt-6 font-display text-[clamp(3rem,9vw,8rem)] font-black">{title}</h1>
        {children && <div className="rise rise-delay-2 mt-10 max-w-2xl text-lg leading-relaxed text-ink/75">{children}</div>}
      </div>
    </section>
  );
}
