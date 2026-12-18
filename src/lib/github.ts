export interface GitHubProfileSnapshot {
  login: string;
  name: string;
  htmlUrl: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  topics: string[];
}

export interface GitHubPublicEvent {
  id: string;
  type: string;
  repoName: string;
  createdAt: string;
}

export interface GitHubDashboardData {
  source: "live" | "snapshot";
  fetchedAt: string;
  profile: GitHubProfileSnapshot;
  repos: GitHubRepoSummary[];
  recentEvents: GitHubPublicEvent[];
}

// Verified snapshot observed directly from GitHub REST API for SanketMaurya0408.
// Used only as fallback when live API requests are offline or rate-limited.
const VERIFIED_SNAPSHOT: GitHubDashboardData = {
  source: "snapshot",
  fetchedAt: "2026-12-19T00:00:00Z",
  profile: {
    login: "SanketMaurya0408",
    name: "Sanket Maurya",
    htmlUrl: "https://github.com/SanketMaurya0408",
    avatarUrl: "https://avatars.githubusercontent.com/u/145918942?v=4",
    publicRepos: 5,
    followers: 0,
    following: 1,
    createdAt: "2023-09-24T14:59:14Z",
  },
  repos: [
    {
      name: "cinematch-movie-recommender",
      description: "Content-based movie recommendation system built with TMDB 5000, TF-IDF, cosine similarity & Streamlit.",
      htmlUrl: "https://github.com/SanketMaurya0408/cinematch-movie-recommender",
      homepage: "https://cinematch-movie-recommender-f9tyz3tpwyn9e7urghmapk.streamlit.app/",
      language: "Python",
      stars: 0,
      forks: 0,
      updatedAt: "2026-12-04T21:47:21Z",
      topics: [],
    },
    {
      name: "Claude-open-source-project",
      description: "UNKNOWN AI — Local-first AI desktop assistant with Electron, TypeScript, offline voice & FastAPI agent.",
      htmlUrl: "https://github.com/SanketMaurya0408/Claude-open-source-project",
      homepage: null,
      language: "TypeScript",
      stars: 0,
      forks: 0,
      updatedAt: "2026-12-02T20:57:22Z",
      topics: [],
    },
    {
      name: "sanket-portfolio",
      description: "Personal developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
      htmlUrl: "https://github.com/SanketMaurya0408/sanket-portfolio",
      homepage: "https://sanket-verse.vercel.app",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      updatedAt: "2026-12-01T00:08:29Z",
      topics: [],
    },
    {
      name: "friday-ai",
      description: "Voice-first Windows desktop assistant powered by Gemini Live API, Playwright, OpenCV & task queues.",
      htmlUrl: "https://github.com/SanketMaurya0408/friday-ai",
      homepage: null,
      language: "Python",
      stars: 0,
      forks: 0,
      updatedAt: "2026-12-09T10:46:38Z",
      topics: [],
    },
    {
      name: "SanketMaurya0408",
      description: "Config files for my GitHub profile.",
      htmlUrl: "https://github.com/SanketMaurya0408/SanketMaurya0408",
      homepage: "https://github.com/SanketMaurya0408",
      language: null,
      stars: 0,
      forks: 0,
      updatedAt: "2026-07-06T11:55:12Z",
      topics: ["config", "github-config"],
    },
  ],
  recentEvents: [
    {
      id: "snapshot-push-1",
      type: "PushEvent",
      repoName: "SanketMaurya0408/friday-ai",
      createdAt: "2026-12-09T10:46:38Z",
    },
  ],
};

// Used only when a repository has no description set on GitHub itself.
// Setting a description on the repo page on GitHub takes priority over these.
const DESCRIPTION_FALLBACKS: Record<string, string> = {
  "cinematch-movie-recommender":
    "Content-based movie recommendation system built with TMDB 5000, TF-IDF, cosine similarity & Streamlit.",
  "Claude-open-source-project":
    "UNKNOWN AI — Local-first AI desktop assistant with Electron, TypeScript, offline voice & FastAPI agent.",
  "friday-ai":
    "Voice-first Windows desktop assistant powered by Gemini Live API, Playwright, OpenCV & task queues.",
  "sanket-portfolio":
    "Personal developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
};

interface RawGitHubUser {
  login: string;
  name: string | null;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface RawGitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  topics?: string[];
}

interface RawGitHubEvent {
  id: string;
  type: string;
  repo?: { name?: string };
  created_at: string;
}

export async function fetchGitHubDashboardData(): Promise<GitHubDashboardData> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "SanketMauryaPortfolio/1.0",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch("https://api.github.com/users/SanketMaurya0408", {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
      fetch("https://api.github.com/users/SanketMaurya0408/repos?sort=updated&per_page=10", {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
      fetch("https://api.github.com/users/SanketMaurya0408/events/public?per_page=8", {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return VERIFIED_SNAPSHOT;
    }

    const user = (await userRes.json()) as RawGitHubUser;
    const repos = (await reposRes.json()) as RawGitHubRepo[];
    const events = eventsRes.ok ? ((await eventsRes.json()) as RawGitHubEvent[]) : [];

    return {
      source: "live",
      fetchedAt: new Date().toISOString(),
      profile: {
        login: user.login,
        name: user.name ?? "Sanket Maurya",
        htmlUrl: user.html_url,
        avatarUrl: user.avatar_url,
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
        createdAt: user.created_at,
      },
      repos: repos
        .filter((repo) => !repo.fork)
        .map((repo) => ({
          name: repo.name,
          description: repo.description ?? DESCRIPTION_FALLBACKS[repo.name] ?? null,
          htmlUrl: repo.html_url,
          homepage: repo.homepage,
          language: repo.language,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          updatedAt: repo.updated_at,
          topics: repo.topics ?? [],
        })),
      recentEvents: events.slice(0, 6).map((evt) => ({
        id: evt.id,
        type: evt.type,
        repoName: evt.repo?.name ?? "SanketMaurya0408",
        createdAt: evt.created_at,
      })),
    };
  } catch {
    return VERIFIED_SNAPSHOT;
  }
}
