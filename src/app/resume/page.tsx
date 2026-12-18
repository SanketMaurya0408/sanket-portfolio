import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, Github, Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { ResumePrintButton } from "@/components/ResumePrintButton";
import {
  ABOUT_NARRATIVE,
  EDUCATION,
  FEATURED_PROJECTS,
  PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description: `Printable and downloadable resume overview for ${PROFILE.name} — ${PROFILE.title}.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-6 print:pt-4">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <ResumePrintButton />
          <a
            href={PROFILE.resumeFilePath}
            download="Sanket_Maurya_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      <article className="glass-panel rounded-3xl p-6 sm:p-10 print:border-slate-300 print:bg-white print:text-slate-900 print:shadow-none">
        {/* Header */}
        <header className="border-b border-white/10 pb-6 print:border-slate-300">
          <h1 className="font-display text-3xl font-bold text-white print:text-slate-900 sm:text-4xl">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-base font-medium text-teal-300 print:text-blue-700">
            MACHINE LEARNING STUDENT | AI DEVELOPER
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300 print:text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {PROFILE.location}
            </span>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-teal-300"
            >
              <Phone className="h-3.5 w-3.5 text-slate-400" />
              {PROFILE.phone}
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-teal-300"
            >
              <Mail className="h-3.5 w-3.5 text-slate-400" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-teal-300"
            >
              <Github className="h-3.5 w-3.5 text-slate-400" />
              github.com/{PROFILE.githubUsername}
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-teal-300"
            >
              <Linkedin className="h-3.5 w-3.5 text-slate-400" />
              LinkedIn
            </a>
            <a
              href={PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-teal-300"
            >
              <Globe className="h-3.5 w-3.5 text-slate-400" />
              sanket-verse.vercel.app
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-teal-300 print:text-blue-700">
            Professional Summary
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300 print:text-slate-700">
            {ABOUT_NARRATIVE[0]} {ABOUT_NARRATIVE[1]}
          </p>
        </section>

        {/* Education */}
        <section className="mt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-teal-300 print:text-blue-700">
            Education
          </h2>
          <div className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 print:border-slate-300 print:bg-slate-50">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-base font-semibold text-white print:text-slate-900">
                {EDUCATION.degree}, {EDUCATION.field}
              </p>
              <p className="text-sm text-slate-300 print:text-slate-700">
                {EDUCATION.institution}
              </p>
            </div>
            <p className="mt-1 text-xs text-slate-400 print:text-slate-600">
              Expected Graduation: {EDUCATION.expectedGraduation} &middot; CGPA: {EDUCATION.cgpa}
            </p>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-teal-300 print:text-blue-700">
            Technical Skills
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {SKILL_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className={`rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 print:border-slate-300 print:bg-slate-50 ${
                  category.id === "tools" ? "sm:col-span-2" : ""
                }`}
              >
                <p className="font-display text-sm font-semibold text-white print:text-slate-900">
                  {category.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                  {category.items.map((item) => item.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-teal-300 print:text-blue-700">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-4">
            {FEATURED_PROJECTS.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 print:border-slate-300 print:bg-slate-50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white print:text-slate-900">
                    {project.title}{" "}
                    <span className="font-normal text-slate-300 print:text-slate-600">
                      &mdash; {project.tagline}
                    </span>
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-teal-300 hover:underline print:text-blue-700"
                    >
                      GitHub repository
                      <ExternalLink className="h-3 w-3 print:hidden" />
                    </a>
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-indigo-300 hover:underline print:text-blue-700"
                      >
                        Live demo
                        <ExternalLink className="h-3 w-3 print:hidden" />
                      </a>
                    ) : null}
                  </div>
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-slate-400 print:text-slate-600">
                  Technologies: {project.technologies.join(", ")}
                </p>
                <p className="mt-2 text-sm text-slate-300 print:text-slate-700">
                  {project.description}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                  {project.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
