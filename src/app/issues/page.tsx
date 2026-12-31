import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { issues } from "@/lib/content";

export const metadata: Metadata = { title: "Issues" };

export default function IssuesPage() {
  return (
    <>
      <PageHero kicker="Two issues per year" title="Issues" />
      <ul className="mx-auto max-w-[1440px] divide-y divide-rule px-5 md:px-10">
        {issues.map((i) => (
          <li key={i.id}>
            <Link href={`/issues/${i.id}`} className="group grid gap-4 py-12 md:grid-cols-12 md:items-baseline">
              <span className="font-display text-7xl font-black text-cobalt md:col-span-2">{String(i.issue).padStart(2, "0")}</span>
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted md:col-span-2">Vol. {i.volume} · No. {i.issue}</span>
              <span className="font-display text-3xl font-bold tracking-[-0.02em] group-hover:text-accent md:col-span-6">{i.title}</span>
              <span className="text-sm text-muted md:col-span-2">{i.publishedAt}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
