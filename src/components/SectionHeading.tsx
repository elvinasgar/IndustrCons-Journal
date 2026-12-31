export function SectionHeading({ kicker, children }: { kicker: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{kicker}</span>
      <h2 className="display-tight font-display text-[clamp(2.4rem,5vw,4.6rem)] font-black">{children}</h2>
    </div>
  );
}
