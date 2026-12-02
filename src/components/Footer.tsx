"use client";

import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#060914]/95">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-teal-400/35 bg-gradient-to-br from-teal-500/20 to-indigo-500/20 font-display text-sm font-bold text-white">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-slate-400">
                  {PROFILE.title} &middot; {PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/resume" className="transition-colors hover:text-white">
              Resume
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Sanket Maurya"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p suppressHydrationWarning>&copy; {new Date().getUTCFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono">Next.js &middot; TypeScript &middot; Tailwind CSS &middot; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
