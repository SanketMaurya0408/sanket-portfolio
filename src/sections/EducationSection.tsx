"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/SpotlightCard";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeading
        eyebrow="Education"
        title="Academic foundation in Computer Science & Machine Learning."
      />

      <Reveal className="mt-10">
        <SpotlightCard className="rounded-3xl p-6 sm:p-9">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:gap-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-400/30 bg-gradient-to-br from-teal-500/15 to-indigo-500/15 text-teal-300">
                <GraduationCap className="h-7 w-7" />
              </span>

              <div className="min-w-0">
                <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1.5 text-base font-medium text-teal-300 sm:text-lg">
                  {EDUCATION.field}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-300">
                  <span className="font-medium text-white">{EDUCATION.institution}</span>
                  <span className="rounded-full border border-teal-400/30 bg-teal-500/10 px-2.5 py-0.5 font-mono text-[11px] text-teal-200">
                    Expected Graduation: {EDUCATION.expectedGraduation}
                  </span>
                  <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-200">
                    CGPA: {EDUCATION.cgpa}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#99a5bd]">
                    <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                    {EDUCATION.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="max-w-md border-t border-white/[0.08] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Focus Areas
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {EDUCATION.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
