import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-blue-400">
        404 &middot; Route Not Found
      </span>
      <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
        The page you requested does not exist on this portfolio. Return to the homepage to explore projects, skills, and contact details.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Homepage
      </Link>
    </div>
  );
}
