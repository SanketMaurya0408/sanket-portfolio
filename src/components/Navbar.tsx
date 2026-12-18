"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useScrollSpy } from "@/hooks/useScrollSpy";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const [activeId, setActiveId] = useScrollSpy(sectionIds, isHome);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = useCallback(() => setMobileOpen(false), []);
  useEscapeKey(closeMobileMenu, mobileOpen);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (!isHome) return;
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  return (
    <>
      {/* Precision scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-teal-400 via-cyan-400 to-indigo-500"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2 transition-all duration-300 sm:px-5 ${
            scrolled
              ? "border border-white/12 bg-[#090c14]/92 shadow-[0_16px_42px_-18px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              : "border border-white/[0.06] bg-[#080a11]/75 backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:gap-3"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-teal-400/35 bg-gradient-to-br from-teal-500/20 to-indigo-500/20 font-display text-xs font-bold tracking-wider text-white transition-transform duration-200 group-hover:scale-105">
              {PROFILE.initials}
            </span>
            <div className="whitespace-nowrap leading-tight">
              <span className="block font-display text-sm font-semibold tracking-tight text-white">
                {PROFILE.name}
              </span>
              <span className="hidden font-mono text-[10px] tracking-wide text-slate-400 sm:block">
                ML &amp; AI Developer
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <li key={item.id}>
                  {isHome ? (
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`relative rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        isActive ? "text-white" : "text-slate-400 hover:text-slate-100"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-xl border border-white/10 bg-white/[0.08]"
                        />
                      ) : null}
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      href={`/#${item.id}`}
                      className="rounded-xl px-3.5 py-2 text-[13px] font-medium text-slate-400 transition-colors hover:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/resume"
              className="hidden items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-blue-400" />
              Resume
            </Link>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 rounded-xl border border-teal-400/35 bg-gradient-to-r from-teal-600 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 sm:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile & tablet drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/15 bg-[#090c14]/[0.98] p-4 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <ul className="grid gap-1 sm:grid-cols-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = isHome && activeId === item.id;
                  return (
                    <li key={item.id}>
                      {isHome ? (
                        <button
                          type="button"
                          onClick={() => handleNavClick(item.id)}
                          className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                            isActive
                              ? "border border-blue-400/25 bg-blue-500/10 text-white"
                              : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive ? (
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                          ) : null}
                        </button>
                      ) : (
                        <Link
                          href={`/#${item.id}`}
                          onClick={() => setMobileOpen(false)}
                          className="block w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
                <Link
                  href="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-slate-200"
                >
                  <FileText className="h-3.5 w-3.5 text-blue-400" />
                  Resume
                </Link>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 px-3 py-2.5 text-xs font-semibold text-white"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
