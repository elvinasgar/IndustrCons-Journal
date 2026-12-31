import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArticlePreview } from "@/components/ArticlePreview";
import { SectionHeading } from "@/components/SectionHeading";
import { Newsletter } from "@/components/Newsletter";
import { articles, authors, callForPapers, categories, currentIssue } from "@/lib/content";

export default function HomePage() {
  const featured = articles.filter((a) => a.featured);
  const recent = articles.slice(0, 4);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-rule">
        <div className="blueprint-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 pb-24 pt-16 md:px-10 lg:grid-cols-12 lg:pt-24">
          <div className="lg:col-span-9">
            <p className="rise font-mono text-[0.75rem] uppercase tracking-[0.22em] text-muted">
              Independent digital engineering publication · English
            </p>
            <h1 className="rise rise-delay-1 display-tight mt-8 font-display text-[clamp(4rem,13.5vw,12.5rem)] font-black">
              Built
              <br />
              <span className="ml-[12vw] text-cobalt">on</span>{" "}
              <span className="text-accent">evidence.</span>
            </h1>
          </div>
          <div className="rise rise-delay-2 flex flex-col justify-end gap-8 lg:col-span-3 lg:col-start-10">
            <p className="text-[1.05rem] leading-relaxed text-ink/80">
              Research from construction, industrial engineering and technology, read alongside the people who build with it.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/articles" className="inline-flex items-center gap-2 bg-ink px-5 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent">
                Read articles <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/submit" className="inline-flex items-center gap-2 border border-ink px-5 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.16em] transition-colors hover:border-accent hover:text-accent">
                Submit
              </Link>
            </div>
          </div>
        </div>
        <p className="mx-auto max-w-[1440px] px-5 pb-8 font-mono text-[0.72rem] uppercase tracking-[0.3em] text-muted md:px-10">
          Knowledge. Research. Innovation.
        </p>
      </section>

      {/* ── Latest issue ── */}
      <section className="mx-auto max-w-[1440px] px-5 py-28 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">Latest issue</span>
            <p className="mt-6 font-display text-[7rem] font-black leading-none text-cobalt">01</p>
            <p className="mt-4 font-mono text-[0.75rem] uppercase tracking-[0.14em] text-muted">{currentIssue.label}</p>
            <p className="mt-2 text-sm text-muted">{currentIssue.publishedAt}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              {currentIssue.title}
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/75">{currentIssue.editorial}</p>
            <Link href="/issues/1" className="mt-10 inline-flex items-center gap-2 border-b-2 border-accent pb-1 font-mono text-[0.75rem] uppercase tracking-[0.16em] hover:text-accent">
              Open the issue <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured research ── */}
      <section className="bg-surface py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading kicker="Featured research">Selected<br />for this issue</SectionHeading>
            <Link href="/articles" className="font-mono text-[0.75rem] uppercase tracking-[0.16em] hover:text-accent">
              All articles →
            </Link>
          </div>
          <div className="grid gap-12 md:grid-cols-2 md:gap-x-16">
            {featured.map((a, i) => (
              <ArticlePreview key={a.slug} article={a} index={`0${i + 1}`} large />
            ))}
          </div>
        </div>
      </section>

      {/* ── Recently published ── */}
      <section className="mx-auto max-w-[1440px] px-5 py-28 md:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionHeading kicker="Recently published">Latest</SectionHeading>
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 lg:col-span-9 lg:gap-x-12">
            {recent.map((a, i) => (
              <li key={a.slug}>
                <ArticlePreview article={a} index={String(i + 1).padStart(2, "0")} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Six categories ── */}
      <section className="border-y border-rule">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className="group relative flex min-h-56 flex-col justify-between border-b border-r border-rule p-8 transition-colors hover:bg-ink hover:text-paper"
            >
              <span className="font-mono text-[0.72rem] tracking-[0.2em] text-accent">{c.index}</span>
              <span className="font-display text-[1.75rem] font-bold leading-tight tracking-[-0.02em]">{c.name}</span>
              <ArrowUpRight className="absolute right-8 top-8 h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </section>

      {/* ── Mission + Authors ── */}
      <section className="mx-auto grid max-w-[1440px] gap-20 px-5 py-28 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading kicker="Editorial mission">Between the lab and the site.</SectionHeading>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink/80">
            <p>
              IndustrCons Journal exists to close the distance between research and the work it should improve. We publish rigorous studies that a site engineer can use and field reports that a researcher can test.
            </p>
            <p>
              Independent, and written for an international readership of students, practitioners and academics.
            </p>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-muted">Featured authors</span>
          <ul className="mt-8 divide-y divide-rule border-y border-rule">
            {authors.map((a, i) => (
              <li key={i} className="flex items-baseline justify-between gap-6 py-5">
                <div>
                  <p className="font-display text-xl font-bold">{a.name}</p>
                  <p className="mt-1 text-sm text-muted">{a.affiliation}</p>
                </div>
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">{a.country}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Call for papers ── */}
      <section className="relative overflow-hidden bg-cobalt text-paper">
        <div className="blueprint-grid absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 py-28 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-paper/70">Call for papers</p>
            <h2 className="display-tight mt-6 font-display text-[clamp(3rem,7vw,6.5rem)] font-black">
              {callForPapers.next}
            </h2>
            <p className="mt-6 max-w-xl text-lg text-paper/85">
              Original research, technical reports and case studies across all six categories. Deadline: {callForPapers.deadline}.
            </p>
          </div>
          <div className="flex items-end lg:col-span-4 lg:col-start-9">
            <Link href="/submit" className="inline-flex w-full items-center justify-between bg-paper px-6 py-5 font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-accent hover:text-paper">
              Submit an article <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="mx-auto max-w-[1440px] px-5 py-28 md:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <h2 className="display-tight font-display text-[clamp(2.4rem,5vw,4.5rem)] font-black">
            Two issues a year.<br />
            <span className="text-accent">No noise.</span>
          </h2>
          <div className="bg-ink p-8 text-paper md:p-12">
            <p className="mb-8 text-paper/75">Get each issue’s table of contents when it is published.</p>
            <Newsletter />
          </div>
        </div>
      </section>
    </>
  );
}
