"use client";

import { useMemo, useState } from "react";
import { ArticlePreview } from "./ArticlePreview";
import { categories, type Article } from "@/lib/content";

export function ArticleList({ articles, initialCategory = "" }: { articles: Article[]; initialCategory?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category && a.category !== category) return false;
      if (!q) return true;
      return [a.title, a.author, a.abstract, a.affiliation].join(" ").toLowerCase().includes(q);
    });
  }, [articles, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-rule pb-8 md:flex-row md:items-center md:justify-between">
        <label className="flex-1">
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titles, authors, abstracts…"
            className="h-12 w-full border border-rule bg-transparent px-4 font-sans placeholder:text-muted focus:border-accent focus:outline-none md:max-w-md"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setCategory("")}
            aria-pressed={category === ""}
            className={`px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] border ${category === "" ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink"}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCategory(c.slug)}
              aria-pressed={category === c.slug}
              className={`px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] border ${category === c.slug ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink"}`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"}
      </p>
      {results.length === 0 ? (
        <p className="py-24 text-center text-muted">No articles match. Try another search or category.</p>
      ) : (
        <ol className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          {results.map((a, i) => (
            <li key={a.slug}>
              <ArticlePreview article={a} index={String(i + 1).padStart(2, "0")} />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
