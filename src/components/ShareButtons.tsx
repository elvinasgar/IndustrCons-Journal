"use client";

import { useState } from "react";

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="flex flex-col gap-3">
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">Share</span>
      <button type="button" onClick={copy} className="border border-ink px-4 py-3 text-left font-mono text-[0.7rem] uppercase tracking-[0.14em] hover:border-accent hover:text-accent">
        {copied ? "Link copied" : "Copy link"}
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window === "undefined" ? "" : window.location.href)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="border border-ink px-4 py-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] hover:border-accent hover:text-accent"
      >
        LinkedIn
      </a>
      <span className="sr-only">{title}</span>
    </div>
  );
}
