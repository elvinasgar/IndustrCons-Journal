export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-2xl space-y-6 text-[1.08rem] leading-[1.75] text-ink/85 [&_h2]:mt-14 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_h3]:mt-10 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-cobalt [&_a]:underline">{children}</div>;
}
