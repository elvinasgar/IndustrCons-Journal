import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { articles, authors } from "@/lib/content";

export const metadata: Metadata = { title: "Authors" };

export default function AuthorsPage() {
  return (
    <>
      <PageHero kicker="Author index" title="Authors" />
      <ul className="mx-auto max-w-[1440px] divide-y divide-rule px-5 md:px-10">
        {authors.map((a, i) => {
          const list = articles.filter((x) => x.author === a.name && x.affiliation === a.affiliation);
          return (
            <li key={i} className="grid gap-4 py-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="font-display text-2xl font-bold">{a.name}</p>
                <p className="mt-1 text-sm text-muted">{a.affiliation} · {a.country}</p>
              </div>
              <p className="text-sm text-muted md:col-span-7">{list.length ? list.map((x) => x.title).join(" · ") : "No published articles yet."}</p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
