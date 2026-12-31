"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 border border-ink px-4 py-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] hover:border-accent hover:text-accent">
      <Printer className="h-4 w-4" /> Print
    </button>
  );
}
