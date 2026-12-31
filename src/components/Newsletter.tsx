"use client";

import { useState } from "react";

export function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // Wire to the newsletter provider once it is chosen.
        setSent(true);
      }}
      className="flex flex-col gap-4 sm:flex-row"
    >
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="you@institution.edu"
        className="h-14 flex-1 border border-paper/30 bg-transparent px-5 text-paper placeholder:text-paper/40 focus:border-accent focus:outline-none"
      />
      <button type="submit" className="h-14 bg-accent px-8 font-mono text-[0.75rem] uppercase tracking-[0.16em] text-paper transition-transform hover:-translate-y-0.5">
        {sent ? "Subscribed" : "Subscribe"}
      </button>
    </form>
  );
}
