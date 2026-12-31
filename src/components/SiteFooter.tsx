import Link from "next/link";
import { Mark } from "./Wordmark";

const cols = [
  {
    title: "Journal",
    links: [
      { href: "/articles", label: "Articles" },
      { href: "/issues", label: "Issues" },
      { href: "/categories", label: "Categories" },
      { href: "/authors", label: "Authors" },
    ],
  },
  {
    title: "Authors",
    links: [
      { href: "/submit", label: "Submit an article" },
      { href: "/author-guidelines", label: "Author guidelines" },
      { href: "/editorial-policy", label: "Editorial policy" },
    ],
  },
  {
    title: "Publication",
    links: [
      { href: "/about", label: "About the journal" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-32 overflow-hidden bg-ink text-paper">
      <div className="blueprint-grid-fine absolute inset-0 text-paper" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-20 md:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Mark className="h-14 w-14 text-paper" />
            <p className="display-tight mt-8 font-display text-[clamp(2.5rem,6vw,5rem)] font-black">
              Knowledge.
              <br />
              Research.
              <br />
              <span className="text-accent">Innovation.</span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 lg:col-span-7 lg:grid-cols-3">
            {cols.map((col) => (
              <div key={col.title}>
                <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-paper/50">{col.title}</h2>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-[0.95rem] text-paper/85 transition-colors hover:text-accent">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-4 border-t border-paper/15 pt-6 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/50 md:flex-row md:justify-between">
          <span>© 2027 IndustrCons Journal · ISSN [placeholder]</span>
          <span>Two issues per year · English</span>
        </div>
      </div>
    </footer>
  );
}
