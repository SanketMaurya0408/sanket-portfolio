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
  email: "sanketms1303@gmail.com",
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
  "My work centers on taking intelligent ideas from model logic and local LLM orchestration all the way to clean, responsive user interfaces. Whether designing a privacy-conscious voice assistant or building content recommendation engines, I care deeply about clarity, system reliability, and real-world utility.",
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
    summary: "Connecting local models and deterministic triggers to streamline desktop workflows.",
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
    subtitle: "Classical ML algorithms, NLP vectorization, and local LLM orchestration",
    items: [
      { name: "Machine Learning", status: "Applied", note: "End-to-end modeling and feature pipelines" },
      { name: "NLP", status: "Applied", note: "Text representation, tokenization, and similarity" },
      { name: "Scikit-learn", status: "Applied", note: "Feature extraction and similarity evaluation" },
      { name: "TF-IDF", status: "Applied", note: "Weighted term-frequency document modeling" },
      { name: "Cosine Similarity", status: "Applied", note: "Vector-space ranking for recommendations" },
      { name: "Ollama", status: "Applied", note: "Local model serving for private AI workflows" },
      { name: "Local LLM Integration", status: "Applied", note: "Offline-capable inference and memory routing" },
    ],
  },
  {
    id: "development",
    title: "Development",
    subtitle: "Frontend, backend, data app, and mobile frameworks",
    items: [
      { name: "React", status: "Applied", note: "Component-driven interactive web interfaces" },
      { name: "Next.js", status: "Applied", note: "App Router architecture, SEO, and SSR/SSG" },
      { name: "Streamlit", status: "Applied", note: "Rapid interactive ML data applications" },
      { name: "FastAPI", status: "Applied", note: "High-performance typed Python API services" },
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
    description: "A personal AI desktop assistant inspired by JARVIS.",
    architectureSummary:
      "Built around a voice-first local pipeline: continuous wake-word detection triggers speech interaction, routing requests through an assistant orchestrator backed by Ollama local LLMs, privacy-focused local memory, and desktop automation handlers.",
    previewImage: "/projects/mr-friday-ai.svg",
    category: "AI Systems & Automation",
    accent: "blue",
    features: [
      "Voice interaction",
      "Wake-word detection",
      "Local AI integration",
      "Ollama integration",
      "Intelligent assistant orchestration",
      "Desktop automation",
      "Privacy-focused local memory",
    ],
    technologies: [
      "Python",
      "Ollama",
      "Local LLM Integration",
      "Voice Pipeline",
      "Desktop Automation",
    ],
    pipeline: [
      { label: "Wake-Word Listener", detail: "Low-overhead trigger detection for hands-free activation" },
      { label: "Voice Interaction", detail: "Captures spoken intent and delivers spoken responses" },
      { label: "Orchestrator + Ollama", detail: "Routes tasks to local LLM reasoning and local memory" },
      { label: "Desktop Automation", detail: "Executes OS-level actions while keeping data local" },
    ],
    repoUrl: "https://github.com/SanketMaurya0408/friday-ai",
    repoLabel: "SanketMaurya0408/friday-ai",
    demoUrl: null,
    demoPlaceholderLabel: "Desktop App · Live Web Demo Unavailable",
  },
  {
    id: "cinematch",
    title: "CINEMATCH",
    tagline: "Intelligent Recommendation Platform",
    description: "An intelligent movie and TV series recommendation platform.",
    architectureSummary:
      "Transforms curated metadata into TF-IDF feature vectors and ranks titles using cosine similarity, packaged inside an interactive discovery interface supporting movie and TV series search, rich media details, and personal watchlist management.",
    previewImage: "/projects/cinematch.svg",
    category: "Applied Machine Learning",
    accent: "violet",
    features: [
      "Machine learning recommendations",
      "TF-IDF vectorization",
      "Cosine similarity",
      "Movie and TV series search",
      "Watchlist management",
      "Interactive media details",
    ],
    technologies: ["Python", "Streamlit", "Scikit-learn", "Pandas"],
    pipeline: [
      { label: "Pandas Processing", detail: "Cleans and merges film and series metadata features" },
      { label: "TF-IDF Vectorizer", detail: "Encodes genres, overview, and tags into weighted vectors" },
      { label: "Cosine Similarity", detail: "Computes nearest semantic neighbors for any query title" },
      { label: "Interactive UI", detail: "Search, media breakdown cards, and watchlist management" },
    ],
    repoUrl: "https://github.com/SanketMaurya0408/cinematch-movie-recommender",
    repoLabel: "SanketMaurya0408/cinematch-movie-recommender",
    demoUrl: null,
    demoPlaceholderLabel: "Demo URL Placeholder · Run via Streamlit",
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
