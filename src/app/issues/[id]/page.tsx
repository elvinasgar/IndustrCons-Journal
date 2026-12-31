import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Download } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ArticlePreview } from "@/components/ArticlePreview";
import { articles, categories, issues } from "@/lib/content";

export function generateStaticParams() {
  return issues.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const i = issues.find((x) => x.id === id);
  return i ? { title: `Vol. ${i.volume} No. ${i.issue}` } : {};
}

export default async function IssuePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const issue = issues.find((x) => x.id === id);
  if (!issue) notFound();
  const inIssue = articles.filter((a) => a.issue === `Vol. ${issue.volume} · Issue ${issue.issue}`);

  return (
    <>
      <PageHero kicker={`Vol. ${issue.volume} · Issue ${issue.issue} · ${issue.publishedAt}`} title={issue.title}>
        {issue.editorial}
      </PageHero>
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 py-20 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted">Table of contents</h2>
          {categories.map((c) => {
            const list = inIssue.filter((a) => a.category === c.slug);
            if (list.length === 0) return null;
            return (
              <section key={c.slug} className="mt-12">
                <h3 className="font-display text-3xl font-bold tracking-[-0.02em]">{c.name}</h3>
                <ol className="mt-6 divide-y divide-rule border-y border-rule">
                  {list.map((a) => (
                    <li key={a.slug} className="flex flex-col gap-1 py-5 md:flex-row md:justify-between">
                      <Link href={`/articles/${a.slug}`} className="font-display text-xl font-bold hover:text-accent">{a.title}</Link>
                      <span className="text-sm text-muted">{a.author}</span>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
        <aside className="space-y-8 lg:col-span-4">
          <div className="aspect-[3/4] bg-ink p-8 text-paper">
            <p className="font-display text-[8rem] font-black leading-none text-accent">{String(issue.issue).padStart(2, "0")}</p>
            <p className="mt-8 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-paper/60">IndustrCons Journal</p>
          </div>
          <a href="#" aria-disabled="true" className="inline-flex w-full items-center justify-center gap-2 border border-ink px-5 py-4 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted">
            <Download className="h-4 w-4" /> Full-issue PDF (pending)
          </a>
        </aside>
      </div>
    </>
  );
}
