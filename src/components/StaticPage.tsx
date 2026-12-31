import { PageHero } from "./PageHero";
import { Prose } from "./Prose";

export function StaticPage({ kicker, title, intro, children }: { kicker: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero kicker={kicker} title={title}>{intro}</PageHero>
      <div className="px-5 py-20 md:px-10"><Prose>{children}</Prose></div>
    </>
  );
}
