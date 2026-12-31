import type { Metadata } from "next";
import { StaticPage } from "@/components/StaticPage";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return (
    <StaticPage kicker="Legal" title="Privacy policy" intro="How submission and subscription data is handled.">
      <p>[Privacy policy text — placeholder. To be reviewed before publication.]</p>
    </StaticPage>
  );
}
