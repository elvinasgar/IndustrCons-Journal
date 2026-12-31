import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ArticleList } from "@/components/ArticleList";
import { articles } from "@/lib/content";

export const metadata: Metadata = { title: "Articles" };

export default function ArticlesPage() {
  return (
    <>
      <PageHero kicker="Archive" title="Articles">
        Every published article, searchable and filterable by category.
      </PageHero>
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
        <ArticleList articles={articles} />
      </div>
    </>
  );
}
