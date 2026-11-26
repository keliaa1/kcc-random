"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="eyebrow inline-flex shrink-0 items-center gap-2 border border-ink px-4 py-3 transition-colors hover:bg-ink hover:text-ivory print:hidden">
      <Printer className="size-4" strokeWidth={1.25} aria-hidden />
      Print / save PDF
    </button>
  );
}
