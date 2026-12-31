import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-40 md:px-10">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="display-tight font-display text-[clamp(3rem,9vw,8rem)] font-black">Not on this page.</h1>
      <Link href="/" className="font-mono text-[0.75rem] uppercase tracking-[0.16em] underline underline-offset-4 hover:text-accent">Back to the journal</Link>
    </section>
  );
}
