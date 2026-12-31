import type { Metadata } from "next";
import { StaticPage } from "@/components/StaticPage";

export const metadata: Metadata = { title: "Editorial policy" };

export default function Page() {
  return (
    <StaticPage kicker="Policy" title="Editorial policy" intro="How manuscripts are accepted, reviewed and published.">
      <p>Editorial decisions are based on originality, methodological rigour and relevance to engineering practice.</p>
      <p>[Editorial board members and reviewer process — placeholder.]</p>
    </StaticPage>
  );
}
