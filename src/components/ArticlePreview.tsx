import Link from "next/link";
import { categories, type Article } from "@/lib/content";

export function ArticlePreview({ article, index, large = false }: { article: Article; index: string; large?: boolean }) {
  const cat = categories.find((c) => c.slug === article.category);
  return (
    <article className="group relative flex h-full flex-col border-t border-ink pt-5">
      <div className="flex items-baseline justify-between font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
        <span>{index}</span>
        <span>{cat?.name}</span>
      </div>
      <h3
        className={`mt-6 font-display font-bold tracking-[-0.03em] transition-colors group-hover:text-accent ${
          large ? "text-[clamp(2rem,3.6vw,3.4rem)] leading-[0.95]" : "text-[1.5rem] leading-[1.1]"
        }`}
      >
        <Link href={`/articles/${article.slug}`} className="after:absolute after:inset-0">
          {article.title}
        </Link>
      </h3>
      {large && <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink/75">{article.abstract}</p>}
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-6 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-muted">
        <span>{article.author}</span>
        <span>{article.readingMinutes} min read</span>
      </div>
    </article>
  );
}
