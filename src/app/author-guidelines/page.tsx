import type { Metadata } from "next";
import { StaticPage } from "@/components/StaticPage";

export const metadata: Metadata = { title: "Author guidelines" };

export default function Page() {
  return (
    <StaticPage kicker="For authors" title="Author guidelines" intro="How to prepare and submit a manuscript.">
      <h2>Format</h2>
      <p>Submit a .docx file with title, abstract, keywords, main text and references.</p>
      <h2>AI usage</h2>
      <p>Disclose any use of AI tools in the manuscript. The submission form asks you to confirm this.</p>
      <h2>Review</h2>
      <p>[Review process details — placeholder until the editorial board is confirmed.]</p>
    </StaticPage>
  );
}
