import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PrintButton } from "@/components/PrintButton";
import { Prose } from "@/components/Prose";
import { ShareButtons } from "@/components/ShareButtons";
import { articles, categories, getArticle, placeholderBody } from "@/lib/content";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  return a ? { title: a.title, description: a.abstract } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const cat = categories.find((c) => c.slug === a.category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: a.title,
    author: { "@type": "Person", name: a.author },
    datePublished: a.publishedAt,
    description: a.abstract,
    keywords: cat?.name,
  };

  return (
    <article className="print:text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-rule px-5 pb-16 pt-16 md:px-10 md:pt-24">
        <div className="mx-auto max-w-[1100px]">
          <Link href="/articles" className="inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted hover:text-accent">
            <ArrowLeft className="h-4 w-4" /> Articles
          </Link>
          <p className="mt-10 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-accent">{cat?.name} · {a.issue}</p>
          <h1 className="display-tight mt-6 font-display text-[clamp(2.6rem,6.5vw,5.8rem)] font-black">{a.title}</h1>
          <dl className="mt-12 grid gap-6 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted sm:grid-cols-4">
            <div><dt>Author</dt><dd className="mt-2 font-sans text-base normal-case tracking-normal text-ink">{a.author}</dd></div>
            <div><dt>Affiliation</dt><dd className="mt-2 font-sans text-base normal-case tracking-normal text-ink">{a.affiliation}</dd></div>
            <div><dt>Published</dt><dd className="mt-2 font-sans text-base normal-case tracking-normal text-ink">{a.publishedAt}</dd></div>
            <div><dt>Reading time</dt><dd className="mt-2 font-sans text-base normal-case tracking-normal text-ink">{a.readingMinutes} min</dd></div>
          </dl>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1100px] gap-12 px-5 py-20 md:px-10 lg:grid-cols-[1fr_200px]">
        <div>
          <section className="mb-16 border-l-4 border-accent pl-6">
            <h2 className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted">Abstract</h2>
            <p className="mt-4 font-display text-2xl leading-snug">{a.abstract}</p>
          </section>
          <Prose>
            {placeholderBody(a).slice(1).map((p, i) => <p key={i}>{p}</p>)}
          </Prose>
          <section className="mx-auto mt-16 max-w-2xl border-t border-rule pt-8">
            <h2 className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted">References</h2>
            <p className="mt-4 text-sm text-muted">[References will appear here from the article file.]</p>
          </section>
        </div>
        <aside className="space-y-8 print:hidden lg:sticky lg:top-28 lg:self-start">
          <ShareButtons title={a.title} />
          <PrintButton />
        </aside>
      </div>
      <nav className="border-t border-rule px-5 py-12 md:px-10 print:hidden" aria-label="More articles">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted">More in this issue</p>
        <ul className="mt-6 flex flex-col gap-4">
          {articles.filter((x) => x.slug !== a.slug).slice(0, 3).map((x) => (
            <li key={x.slug}><Link href={`/articles/${x.slug}`} className="font-display text-2xl font-bold hover:text-accent">{x.title}</Link></li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
