"use client";

import { useState } from "react";
import { categories } from "@/lib/content";

type Errors = Record<string, string>;

export function SubmitForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const req = ["name", "email", "country", "institution", "title", "category", "abstract"];
    for (const k of req) if (!String(data.get(k) ?? "").trim()) e[k] = "Required";
    const email = String(data.get("email") ?? "");
    if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter a valid email";
    const file = data.get("file") as File | null;
    if (!file || file.size === 0) e.file = "Attach your manuscript (.docx)";
    else if (!file.name.toLowerCase().endsWith(".docx")) e.file = "Only .docx files are accepted";
    for (const k of ["originality", "ai", "copyright"]) if (!data.get(k)) e[k] = "Please confirm";
    return e;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setStatus("sending");
    // Connect to the secure submission backend (e.g. a form endpoint or storage bucket) here.
    await new Promise((r) => setTimeout(r, 600));
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="border border-ink p-10">
        <p className="font-display text-4xl font-black text-accent">Received.</p>
        <p className="mt-4 text-lg text-ink/80">
          Thank you. Your submission is recorded locally in this demo. Connect the backend to send it to the editors.
        </p>
      </div>
    );
  }

  const field = "mt-2 w-full border border-rule bg-transparent px-4 py-3 focus:border-accent focus:outline-none";
  const label = "font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted";
  const err = (k: string) => errors[k] && <p role="alert" className="mt-2 text-sm text-accent">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 md:grid-cols-2" aria-label="Submit an article">
      <label className="block">
        <span className={label}>Full name</span>
        <input id="name" name="name" autoComplete="name" className={field} />
        {err("name")}
      </label>
      <label className="block">
        <span className={label}>Email</span>
        <input id="email" name="email" type="email" autoComplete="email" className={field} />
        {err("email")}
      </label>
      <label className="block">
        <span className={label}>Country</span>
        <input id="country" name="country" autoComplete="country-name" className={field} />
        {err("country")}
      </label>
      <label className="block">
        <span className={label}>Institution / Company</span>
        <input id="institution" name="institution" className={field} />
        {err("institution")}
      </label>
      <label className="block md:col-span-2">
        <span className={label}>Article title</span>
        <input id="title" name="title" className={field} />
        {err("title")}
      </label>
      <label className="block">
        <span className={label}>Category</span>
        <select id="category" name="category" className={field} defaultValue="">
          <option value="" disabled>Choose a category</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        {err("category")}
      </label>
      <label className="block">
        <span className={label}>Manuscript (.docx)</span>
        <input id="file" name="file" type="file" accept=".docx" className={`${field} file:mr-4 file:border-0 file:bg-ink file:px-3 file:py-2 file:text-paper`} />
        {err("file")}
      </label>
      <label className="block md:col-span-2">
        <span className={label}>Abstract</span>
        <textarea id="abstract" name="abstract" rows={6} className={field} />
        {err("abstract")}
      </label>
      <fieldset className="space-y-4 md:col-span-2">
        <legend className={label}>Declarations</legend>
        {[
          { id: "originality", text: "This work is original and not under review elsewhere." },
          { id: "ai", text: "I have disclosed any use of AI tools in the manuscript." },
          { id: "copyright", text: "I agree to the journal’s copyright terms." },
        ].map((d) => (
          <div key={d.id}>
            <label className="flex items-start gap-3">
              <input id={d.id} name={d.id} type="checkbox" className="mt-1 h-4 w-4 accent-[var(--accent)]" />
              <span>{d.text}</span>
            </label>
            {err(d.id)}
          </div>
        ))}
      </fieldset>
      <div className="md:col-span-2">
        <button type="submit" disabled={status === "sending"} className="bg-accent px-8 py-4 font-mono text-[0.75rem] uppercase tracking-[0.16em] text-paper transition-transform hover:-translate-y-0.5 disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Submit article"}
        </button>
      </div>
    </form>
  );
}
