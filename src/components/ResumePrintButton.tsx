"use client";

import { Printer } from "lucide-react";

export function ResumePrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-blue-400/40 hover:bg-white/[0.1]"
    >
      <Printer className="h-3.5 w-3.5 text-blue-400" />
      Print / Save as PDF
    </button>
  );
}
