"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Activity,
  Calendar,
  ExternalLink,
  FolderGit2,
  GitCommitHorizontal,
  GitFork,
  Github,
  Star,
} from "lucide-react";
import type { GitHubDashboardData } from "@/lib/github";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/SpotlightCard";

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "bg-blue-400",
  HTML: "bg-orange-400",
  TypeScript: "bg-sky-400",
  JavaScript: "bg-yellow-400",
  Kotlin: "bg-violet-400",
};

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recently";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatEventLabel(type: string): string {
  if (type === "PushEvent") return "Pushed commits to";
  if (type === "CreateEvent") return "Created branch or repo in";
  if (type === "PullRequestEvent") return "Updated pull request in";
  return `${type.replace("Event", "")} on`;
}

export function GitHubSection({ data }: { data: GitHubDashboardData }) {
  const { profile, repos, recentEvents, source } = data;
  const [avatarError, setAvatarError] = useState(false);
  const joinedYear = new Date(profile.createdAt).getUTCFullYear();
  const languageCount = new Set(repos.map((repo) => repo.language).filter(Boolean)).size;
  // Only surface social counts once they say something; otherwise show neutral facts.
  const stats =
    profile.followers > 0
      ? [
          { label: "Repos", value: profile.publicRepos },
          { label: "Followers", value: profile.followers },
          { label: "Following", value: profile.following },
        ]
      : [
          { label: "Repos", value: profile.publicRepos },
          { label: "Languages", value: languageCount },
        ];

  return (
    <section
      id="github"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="GitHub Integration"
          title="Open-source activity & public repositories."
          description="Live repository metadata and recent public activity synced directly from GitHub without synthetic metrics."
        />

        <Reveal>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <span
              className={`h-2 w-2 rounded-full ${
                source === "live" ? "bg-emerald-400" : "bg-blue-400"
              }`}
            />
            {source === "live" ? "Live GitHub REST API" : "Verified GitHub Snapshot"}
          </span>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Profile Card */}
        <Reveal className="min-w-0 lg:col-span-4">
          <SpotlightCard className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6">
            <div className="min-w-0">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0c101b]">
                  <Image
                    src={avatarError ? "/images/profile-placeholder.svg" : profile.avatarUrl}
                    alt={`${profile.name} GitHub avatar`}
                    width={64}
                    height={64}
                    sizes="64px"
                    unoptimized={avatarError}
                    onError={() => setAvatarError(true)}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-lg font-bold text-white">
                    {profile.name}
                  </h3>
                  <p className="truncate font-mono text-xs text-blue-400">@{profile.login}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#99a5bd]">
                    <Calendar className="h-3 w-3 shrink-0" />
                    Joined {Number.isNaN(joinedYear) ? "2023" : joinedYear}
                  </p>
                </div>
              </div>

              <div
                className={`mt-6 grid gap-2.5 text-center ${
                  stats.length === 3 ? "grid-cols-3" : "grid-cols-2"
                }`}
              >
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-2 py-3"
                  >
                    <p className="font-display text-xl font-bold text-white">{stat.value}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Honest recent public activity */}
              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <Activity className="h-3.5 w-3.5 text-violet-400" />
                  Recent Public Events
                </p>

                {recentEvents.length > 0 ? (
                  <ul className="mt-3 space-y-2.5">
                    {recentEvents.slice(0, 3).map((evt) => (
                      <li
                        key={evt.id}
                        className="flex min-w-0 items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-xs"
                      >
                        <GitCommitHorizontal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                        <div className="min-w-0 flex-1">
                          <p className="break-words text-slate-300">
                            {formatEventLabel(evt.type)}{" "}
                            <span className="break-all font-mono text-white">
                              {evt.repoName.replace(`${profile.login}/`, "")}
                            </span>
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                            {formatShortDate(evt.createdAt)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-xs text-slate-400">
                    No public push events within GitHub&apos;s recent 90-day public event window.
                  </p>
                )}
              </div>
            </div>

            <a
              href={profile.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Github className="h-4 w-4" />
              View Full GitHub Profile
              <ExternalLink className="h-3.5 w-3.5 opacity-70" />
            </a>
          </SpotlightCard>
        </Reveal>

        {/* Public Repositories Grid */}
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-8">
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {repos.map((repo, idx) => {
              const langDot = repo.language
                ? LANGUAGE_COLORS[repo.language] ?? "bg-slate-400"
                : "bg-slate-500";
              return (
                <Reveal key={repo.name} delay={idx * 0.05} className="min-w-0">
                  <motion.a
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full min-w-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <SpotlightCard
                      accent={idx % 2 === 1 ? "violet" : "blue"}
                      className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 flex-1 items-center gap-2.5">
                            <FolderGit2 className="h-4 w-4 shrink-0 text-blue-400" />
                            <h4 className="truncate font-mono text-sm font-semibold text-white">
                              {repo.name}
                            </h4>
                          </div>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                        </div>

                        <p className="mt-2.5 text-xs leading-relaxed text-[#99a5bd]">
                          {repo.description ||
                            "Public repository hosted under @SanketMaurya0408 on GitHub."}
                        </p>

                        {repo.topics.length > 0 ? (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {repo.topics.slice(0, 3).map((topic) => (
                              <span
                                key={topic}
                                className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-slate-400">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1.5">
                            <span className={`h-2 w-2 rounded-full ${langDot}`} />
                            {repo.language ?? "Config / Markdown"}
                          </span>
                          {repo.stars > 0 ? (
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3 text-slate-500" />
                              {repo.stars}
                            </span>
                          ) : null}
                          {repo.forks > 0 ? (
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="h-3 w-3 text-slate-500" />
                              {repo.forks}
                            </span>
                          ) : null}
                        </div>
                        <span>Updated {formatShortDate(repo.updatedAt)}</span>
                      </div>
                    </SpotlightCard>
                  </motion.a>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.12} className="min-w-0">
            <SpotlightCard className="flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  Full Contribution Calendar &amp; Commit History
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#99a5bd]">
                  View complete contribution graphs and commit logs directly on GitHub rather than estimated charts.
                </p>
              </div>
              <a
                href={`${profile.htmlUrl}?tab=overview`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/20"
              >
                Open GitHub Activity
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
