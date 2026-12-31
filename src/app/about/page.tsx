import type { Metadata } from "next";
import { StaticPage } from "@/components/StaticPage";

export const metadata: Metadata = { title: "About the journal" };

export default function Page() {
  return (
    <StaticPage kicker="Mission" title="About the journal" intro="IndustrCons Journal connects research, construction, industrial engineering, technology and real-world industry experience.">
      <p>The journal publishes two issues a year. Its aim is to make research usable on site and to bring field experience back into the research record.</p>
      <h2>Who it is for</h2>
      <ul><li>Engineering students</li><li>Civil, construction and industrial engineers</li><li>Researchers and academics</li><li>Industry professionals</li></ul>
      <p>Publisher details, ISSN and indexing status: [placeholder — to be provided].</p>
    </StaticPage>
  );
}
