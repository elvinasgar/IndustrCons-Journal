import type { Metadata } from "next";
import { StaticPage } from "@/components/StaticPage";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <StaticPage kicker="Publication information" title="Contact" intro="Reach the editorial office.">
      <p>Editorial office email: [placeholder]</p>
      <p>Postal address: [placeholder]</p>
      <p>Publisher and legal details will appear here once confirmed.</p>
    </StaticPage>
  );
}
