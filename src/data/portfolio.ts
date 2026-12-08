export type SkillStatus = "Core" | "Applied" | "Learning";

export interface SkillItem {
  name: string;
  status: SkillStatus;
  note: string;
}

export interface SkillCategory {
  id: "programming" | "ai-ml" | "development" | "tools";
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectStage {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  architectureSummary: string;
  previewImage: string;
  category: string;
  accent: "blue" | "violet";
  features: string[];
  technologies: string[];
  pipeline: ProjectStage[];
  repoUrl: string;
  repoLabel: string;
  demoUrl: string | null;
  demoPlaceholderLabel: string;
}

export interface InterestItem {
  title: string;
  summary: string;
  icon: "brain" | "cpu" | "layers" | "terminal" | "workflow" | "smartphone";
}

export const PROFILE = {
  name: "Sanket Maurya",
  initials: "SM",
  title: "AI Engineer & Full-Stack Developer",
  location: "India",
  heroHeading: "Hi, I'm Sanket Maurya.",
  heroIntro:
    "I build intelligent applications, AI-powered experiences, and modern software solutions that solve real-world problems.",
  email: "sanketms.0408@gmail.com",
  githubUsername: "SanketMaurya0408",
  githubUrl: "https://github.com/SanketMaurya0408",
  linkedinUrl: "https://www.linkedin.com/in/sanket-maurya-9817a8342",
  linkedinDisplay: "linkedin.com/in/sanket-maurya-9817a8342",
  resumeFilePath: "/resume/Sanket_Maurya_Resume.pdf",
} as const;

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
] as const;

export const ABOUT_NARRATIVE = [
  "I am a final-year computer science student specializing in Machine Learning with a strong focus on building practical AI software and modern full-stack applications.",
  "My work centers on taking intelligent ideas from model logic and agentic AI orchestration all the way to clean, responsive user interfaces. Whether designing a real-time voice desktop assistant or building content-based recommendation engines, I care deeply about clarity, system reliability, and real-world utility.",
] as const;

export const INTEREST_AREAS: InterestItem[] = [
  {
    title: "Artificial Intelligence",
    summary: "Designing assistant workflows, reasoning pipelines, and practical AI-driven tools.",
    icon: "brain",
  },
  {
    title: "Machine Learning",
    summary: "Applying vectorization, similarity ranking, and classical ML models to real datasets.",
    icon: "cpu",
  },
  {
    title: "Full-Stack Development",
    summary: "Crafting cohesive web architectures from reactive frontends to structured Python APIs.",
    icon: "layers",
  },
  {
    title: "Python Development",
    summary: "Building data pipelines, automation engines, ML prototypes, and backend services.",
    icon: "terminal",
  },
  {
    title: "Intelligent Automation",
    summary: "Connecting AI agents and deterministic triggers to streamline desktop and browser workflows.",
    icon: "workflow",
  },
  {
    title: "Android Development",
    summary: "Exploring native Kotlin and declarative Jetpack Compose interfaces for mobile experiences.",
    icon: "smartphone",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Languages used across AI systems, web apps, and mobile exploration",
    items: [
      { name: "Python", status: "Core", note: "Primary language for AI, ML, and automation" },
      { name: "JavaScript", status: "Applied", note: "Interactive browser interfaces and DOM logic" },
      { name: "TypeScript", status: "Applied", note: "Type-safe React and Next.js application code" },
      { name: "Kotlin", status: "Learning", note: "Modern Android development and Compose UI" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    subtitle: "Classical ML algorithms, NLP vectorization, vision, and multimodal AI orchestration",
    items: [
      { name: "Machine Learning", status: "Applied", note: "End-to-end modeling and feature pipelines" },
      { name: "NLP", status: "Applied", note: "Text representation, tokenization, and similarity" },
      { name: "Scikit-learn", status: "Applied", note: "Feature extraction and similarity evaluation" },
      { name: "TF-IDF", status: "Applied", note: "Weighted term-frequency document modeling" },
      { name: "Cosine Similarity", status: "Applied", note: "Vector-space ranking for recommendations" },
      { name: "Google Gemini API", status: "Applied", note: "Real-time voice reasoning, tool calling, and multimodal workflows" },
      { name: "OpenCV", status: "Applied", note: "Screen capture analysis and visual automation" },
    ],
  },
  {
    id: "development",
    title: "Development",
    subtitle: "Frontend, backend, automation, data app, and mobile frameworks",
    items: [
      { name: "React", status: "Applied", note: "Component-driven interactive web interfaces" },
      { name: "Next.js", status: "Applied", note: "App Router architecture, SEO, and SSR/SSG" },
      { name: "Streamlit", status: "Applied", note: "Rapid interactive ML data applications" },
      { name: "FastAPI", status: "Applied", note: "High-performance typed Python API services" },
      { name: "Playwright", status: "Applied", note: "Automated browser navigation and web task execution" },
      { name: "Android Development", status: "Learning", note: "Native mobile application architecture" },
      { name: "Jetpack Compose", status: "Learning", note: "Declarative UI toolkit for Android" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Daily engineering environment, version control, and AI workflows",
    items: [
      { name: "Git", status: "Core", note: "Branching, history hygiene, and collaboration" },
      { name: "GitHub", status: "Core", note: "Repository hosting and open-source publishing" },
      { name: "VS Code", status: "Core", note: "Primary code editing and debugging workspace" },
      { name: "Google Antigravity", status: "Core", note: "Agentic coding and architecture workflow" },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "mr-friday-ai",
    title: "MR. FRIDAY AI",
    tagline: "Personal AI Desktop Assistant",
    description: "A Windows-first personal AI voice assistant inspired by JARVIS.",
    architectureSummary:
      "Built around a real-time bidirectional audio pipeline powered by the Google Gemini Live API (google-genai), paired with double-clap wake and auto-mute, a task planner/executor agent, long-term JSON memory, Playwright browser automation, OpenCV screen understanding, and Windows desktop control.",
    previewImage: "/projects/mr-friday-ai.svg",
    category: "AI Systems & Automation",
    accent: "blue",
    features: [
      "Real-time voice conversations",
      "Double-clap wake & auto-mute",
      "Gemini Live API reasoning",
      "Planner & executor agent",
      "Browser automation (Playwright)",
      "Screen understanding (OpenCV)",
      "Windows desktop automation",
      "Long-term JSON memory",
    ],
    technologies: [
      "Python",
      "Google Gemini",
      "Playwright",
      "OpenCV",
      "PyAutoGUI",
    ],
    pipeline: [
      { label: "Clap Wake", detail: "Detects a double clap to wake the assistant from mute, then auto-mutes after silence" },
      { label: "Gemini Live", detail: "Streams real-time audio and tool calls via the google-genai Live API" },
      { label: "Agent Planner", detail: "Coordinates task queues, execution steps, and long-term JSON memory" },
      { label: "OS & Browser", detail: "Executes Windows desktop controls and Playwright web automation tasks" },
    ],
    repoUrl: "https://github.com/SanketMaurya0408/friday-ai",
    repoLabel: "SanketMaurya0408/friday-ai",
    demoUrl: null,
    demoPlaceholderLabel: "Desktop App · Windows Python Runtime",
  },
  {
    id: "cinematch",
    title: "CINEMATCH",
    tagline: "Content-Based Movie Recommender",
    description: "A content-based movie recommendation platform built on the TMDB 5000 dataset.",
    architectureSummary:
      "Combines movie genres, keywords, cast, and director credits into TF-IDF feature vectors ranked via cosine similarity, packaged inside a Streamlit discovery UI with genre filtering, concurrent poster caching, and rich metadata cards.",
    previewImage: "/projects/cinematch.svg",
    category: "Applied Machine Learning",
    accent: "violet",
    features: [
      "Content-based recommendations",
      "TF-IDF vectorization",
      "Cosine similarity scoring",
      "Genre & popularity filtering",
      "Concurrent poster caching",
      "Rich movie metadata views",
    ],
    technologies: ["Python", "Streamlit", "Scikit-learn", "Pandas", "Pillow"],
    pipeline: [
      { label: "TMDB Prep", detail: "Merges TMDB 5000 movies and credits into unified feature tags" },
      { label: "TF-IDF Vectors", detail: "Encodes genres, keywords, cast, and director into weighted matrices" },
      { label: "Cosine Match", detail: "Ranks nearest semantic neighbors and computes similarity match percentages" },
      { label: "Streamlit UI", detail: "Interactive search, genre filters, metadata chips, and cached posters" },
    ],
    repoUrl: "https://github.com/SanketMaurya0408/cinematch-movie-recommender",
    repoLabel: "SanketMaurya0408/cinematch-movie-recommender",
    demoUrl: "https://cinematch-movie-recommender-f9tyz3tpwyn9e7urghmapk.streamlit.app/",
    demoPlaceholderLabel: "Streamlit App · Run Locally via Repo",
  },
  {
    id: "unknown-ai",
    title: "UNKNOWN AI",
    tagline: "Local-First Desktop AI Companion",
    description:
      "A local-first Windows desktop AI assistant with a 3D character companion, built as an Electron app with a permission-checked Python agent.",
    architectureSummary:
      "Combines a HUD and 3D character stage with multi-provider AI routing across local and cloud models, offline voice and streamed chat, and a desktop agent whose actions are permission-checked. API keys stay out of the renderer, high-risk actions need confirmation, and an emergency-stop hotkey halts the agent.",
    previewImage: "/projects/unknown-ai.svg",
    category: "AI Systems & Desktop Apps",
    accent: "blue",
    features: [
      "Multi-provider AI routing (local and cloud models)",
      "Offline voice and streamed chat",
      "3D character stage with a mini companion window",
      "Permission-checked Python desktop agent",
      "Confirmation required for high-risk actions",
      "Encrypted API key storage kept out of the UI process",
      "Emergency-stop hotkey",
    ],
    technologies: ["TypeScript", "Electron", "Python", "Node.js"],
    pipeline: [
      { label: "Voice & Chat", detail: "Offline voice input and streamed chat in a HUD with a 3D character stage" },
      { label: "Provider Router", detail: "Routes requests across local and cloud model providers" },
      { label: "Desktop Agent", detail: "Python agent that runs desktop actions after permission checks" },
      { label: "Safety Layer", detail: "Confirmation for risky actions, protected key storage, SSRF-guarded fetches, emergency stop" },
    ],
    repoUrl: "https://github.com/SanketMaurya0408/Claude-open-source-project",
    repoLabel: "SanketMaurya0408/Claude-open-source-project",
    demoUrl: null,
    demoPlaceholderLabel: "Desktop App · Windows Electron Runtime",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Technology (B.Tech)",
  status: "Final year",
  field: "Computer Science / Machine Learning specialization",
  institution: "Shobhit University, Meerut",
  location: "Meerut, Uttar Pradesh, India",
  focusAreas: [
    "Machine Learning",
    "Natural Language Processing",
    "Python Software Engineering",
    "Full-Stack Web Systems",
    "Intelligent Automation",
  ],
} as const;
