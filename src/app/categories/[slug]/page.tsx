import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ArticleList } from "@/components/ArticleList";
import { articles, categories, getCategory } from "@/lib/content";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  return c ? { title: c.name } : {};
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  return (
    <>
      <PageHero kicker={`Category ${c.index}`} title={c.name} />
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
        <ArticleList articles={articles.filter((a) => a.category === c.slug)} />
      </div>
    </>
  );
}
