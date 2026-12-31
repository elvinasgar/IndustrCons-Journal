import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/articles", label: "Articles" },
  { href: "/issues", label: "Issues" },
  { href: "/categories", label: "Categories" },
  { href: "/authors", label: "Authors" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-4 md:px-10">
        <Wordmark />
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/submit"
            className="hidden bg-accent px-4 py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-paper transition-transform hover:-translate-y-0.5 md:inline-block"
          >
            Submit a paper
          </Link>
          <ThemeToggle />
        </div>
      </div>
      <nav aria-label="Primary mobile" className="flex gap-5 overflow-x-auto border-t border-rule px-5 py-3 lg:hidden">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.16em]">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
