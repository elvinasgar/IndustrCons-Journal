import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SubmitForm } from "@/components/SubmitForm";

export const metadata: Metadata = { title: "Submit an article" };

export default function SubmitPage() {
  return (
    <>
      <PageHero kicker="No accounts required" title="Submit">
        Send a .docx manuscript with an abstract. Please read the author guidelines before submitting.
      </PageHero>
      <div className="mx-auto max-w-[1100px] px-5 py-20 md:px-10">
        <SubmitForm />
      </div>
    </>
  );
}
