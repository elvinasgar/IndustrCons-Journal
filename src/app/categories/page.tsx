import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { categories } from "@/lib/content";

export const metadata: Metadata = { title: "Categories" };

export default function CategoriesPage() {
  return (
    <>
      <PageHero kicker="Six editorial categories" title="Categories" />
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Link key={c.slug} href={`/categories/${c.slug}`} className="group relative flex min-h-56 flex-col justify-between border-b border-r border-rule p-8 transition-colors hover:bg-ink hover:text-paper">
            <span className="font-mono text-[0.72rem] tracking-[0.2em] text-accent">{c.index}</span>
            <span className="font-display text-[1.75rem] font-bold leading-tight tracking-[-0.02em]">{c.name}</span>
            <ArrowUpRight className="absolute right-8 top-8 h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </>
  );
}
