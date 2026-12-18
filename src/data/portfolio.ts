export type SkillStatus = "Core" | "Applied" | "Learning";

export interface SkillItem {
  name: string;
  status: SkillStatus;
  note: string;
}

export interface SkillCategory {
  id: "programming" | "ml-data" | "ai-vision" | "frameworks" | "tools";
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
  highlights: string[];
  previewImage: string;
  category: string;
  accent: "blue" | "violet" | "teal";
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
  icon: "brain" | "cpu" | "layers" | "terminal" | "workflow" | "shield";
}

export const PROFILE = {
  name: "Sanket Maurya",
  initials: "SM",
  title: "Machine Learning Student & AI Developer",
  shortRole: "ML & AI Developer",
  location: "India",
  phone: "+91 8528011868",
  phoneHref: "tel:+918528011868",
  heroHeading: "Hi, I'm Sanket Maurya.",
  heroIntro:
    "Computer Science student specializing in Machine Learning, building recommendation systems and AI desktop assistants integrating Gemini APIs, browser control, and agent workflows.",
  email: "sanketms.0408@gmail.com",
  githubUsername: "SanketMaurya0408",
  githubUrl: "https://github.com/SanketMaurya0408",
  linkedinUrl: "https://www.linkedin.com/in/sanket-maurya-9817a8342",
  linkedinDisplay: "linkedin.com/in/sanket-maurya-9817a8342",
  portfolioUrl: "https://sanket-verse.vercel.app",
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
  "Computer Science student specializing in Machine Learning, with hands-on project work in Python, NLP, recommendation systems, and AI-powered applications.",
  "Built a TF-IDF and cosine-similarity movie recommender (CineMatch) and AI desktop assistants (MR. FRIDAY AI and UNKNOWN AI) integrating Gemini APIs, offline voice features, browser control, permission gates, and multi-step agent workflows.",
] as const;

export const INTEREST_AREAS: InterestItem[] = [
  {
    title: "Machine Learning",
    summary: "Applying TF-IDF vectorization, cosine similarity ranking, and structured feature pipelines to real datasets.",
    icon: "cpu",
  },
  {
    title: "Natural Language Processing",
    summary: "Transforming unstructured text metadata into weighted representations for accurate semantic matching.",
    icon: "brain",
  },
  {
    title: "AI Desktop Assistants",
    summary: "Building voice-first companions powered by Gemini Live API, offline speech options, and persistent memory.",
    icon: "workflow",
  },
  {
    title: "Python Engineering",
    summary: "Separating core ML logic from interfaces, writing automated pytest suites, and maintaining CI workflows.",
    icon: "terminal",
  },
  {
    title: "Browser & Agent Automation",
    summary: "Connecting task queues, execution recovery, and Playwright browser control to complete multi-step goals.",
    icon: "layers",
  },
  {
    title: "Safety & Permission Gates",
    summary: "Enforcing path/command safety checks and explicit user confirmation for high-risk desktop actions.",
    icon: "shield",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages across machine learning pipelines, web services, and desktop apps",
    items: [
      { name: "Python", status: "Core", note: "Primary language for ML, NLP, FastAPI agents, and automation" },
      { name: "JavaScript", status: "Applied", note: "Interactive web scripting and runtime integration" },
      { name: "TypeScript", status: "Applied", note: "Type-safe Electron, Node.js, React, and Next.js apps" },
    ],
  },
  {
    id: "ml-data",
    title: "Machine Learning & Data",
    subtitle: "Feature extraction, vector similarity ranking, and recommendation pipelines",
    items: [
      { name: "Machine Learning", status: "Applied", note: "End-to-end modeling, testing, and evaluation workflows" },
      { name: "NLP", status: "Applied", note: "Metadata tagging, tokenization, and semantic similarity" },
      { name: "scikit-learn", status: "Applied", note: "TF-IDF vectorization and cosine similarity matrices" },
      { name: "NumPy", status: "Applied", note: "Numerical arrays and vectorized matrix operations" },
      { name: "pandas", status: "Applied", note: "Dataset merging, cleaning, and feature preparation" },
      { name: "TF-IDF", status: "Applied", note: "Weighted term-frequency document representations" },
      { name: "Cosine Similarity", status: "Applied", note: "Vector-space ranking and match scoring" },
      { name: "Recommendation Systems", status: "Applied", note: "Content-based ranking with genre filtering" },
    ],
  },
  {
    id: "ai-vision",
    title: "AI & Computer Vision",
    subtitle: "Multimodal LLM APIs, real-time voice sessions, and screen understanding",
    items: [
      { name: "Google Gemini API", status: "Applied", note: "Task planning, memory extraction, and multimodal reasoning" },
      { name: "Gemini Live API", status: "Applied", note: "Real-time bidirectional native audio and tool calling" },
      { name: "OpenCV", status: "Applied", note: "Screen understanding and visual processing for automation" },
    ],
  },
  {
    id: "frameworks",
    title: "Application Frameworks & Tools",
    subtitle: "Interactive ML interfaces, Python APIs, desktop runtimes, and browser automation",
    items: [
      { name: "Streamlit", status: "Applied", note: "Interactive ML discovery interfaces and poster caching" },
      { name: "FastAPI", status: "Applied", note: "Typed Python desktop-agent and API backend services" },
      { name: "Node.js", status: "Applied", note: "Desktop app runtime and backend orchestration" },
      { name: "Playwright", status: "Applied", note: "Automated browser navigation and web task execution" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Daily development environment, version control, and AI-assisted engineering tools",
    items: [
      { name: "Git", status: "Core", note: "Branching, commit hygiene, and pull-request workflows" },
      { name: "GitHub", status: "Core", note: "Repository hosting, CI workflows, and open-source publishing" },
      { name: "VS Code", status: "Core", note: "Primary code editing, testing, and debugging environment" },
      { name: "Google Antigravity", status: "Core", note: "Agentic coding and architecture workflow" },
      { name: "Claude", status: "Applied", note: "AI-assisted engineering, code review, and refactoring" },
      { name: "Codex", status: "Applied", note: "Automated coding tasks and repository assistance" },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "cinematch",
    title: "CINEMATCH",
    tagline: "Content-Based Movie Recommendation System",
    description:
      "Built a movie recommender using the TMDB 5000 dataset. Combines genres, keywords, cast and director details into tags, vectorizes them with TF-IDF and ranks similar movies using cosine similarity.",
    architectureSummary:
      "Separates tested recommendation logic (recommender.py) from the Streamlit UI, enabling reliable parsing, ranking, genre filtering, selectable recommendation counts (top 8 / 12 / 16), and on-demand poster caching.",
    highlights: [
      "Added genre filtering, selectable recommendation counts and movie cards with poster, year and rating details.",
      "Separated recommendation logic from the Streamlit interface and added tests for parsing and ranking.",
    ],
    previewImage: "/projects/cinematch.svg",
    category: "Applied Machine Learning",
    accent: "violet",
    features: [
      "TMDB 5000 content-based ranking",
      "TF-IDF & cosine similarity",
      "Genre filtering & browse mode",
      "Selectable result counts (8 / 12 / 16)",
      "Poster, year & rating movie cards",
      "Decoupled logic with pytest & CI",
    ],
    technologies: ["Python", "Streamlit", "scikit-learn", "pandas"],
    pipeline: [
      { label: "TMDB Prep", detail: "Merges TMDB 5000 movies and credits into unified feature tags" },
      { label: "TF-IDF Vectors", detail: "Encodes genres, keywords, cast, and director into weighted matrices" },
      { label: "Cosine Match", detail: "Ranks nearest semantic neighbors and computes similarity match percentages" },
      { label: "Streamlit UI", detail: "Genre filtering, top-N selector, metadata cards, and cached posters" },
    ],
    repoUrl: "https://github.com/SanketMaurya0408/cinematch-movie-recommender",
    repoLabel: "SanketMaurya0408/cinematch-movie-recommender",
    demoUrl: "https://cinematch-movie-recommender-f9tyz3tpwyn9e7urghmapk.streamlit.app/",
    demoPlaceholderLabel: "Live Demo",
  },
  {
    id: "mr-friday-ai",
    title: "MR. FRIDAY AI",
    tagline: "Voice-First Windows Desktop Assistant",
    description:
      "Developed a voice-first desktop assistant with real-time Gemini Live conversations, multi-step task planning, browser control, screen understanding and local JSON memory.",
    architectureSummary:
      "Combines real-time bidirectional Gemini Live audio with wake/mute handling (double-clap wake and auto-mute), queued multi-step planning with execution recovery, Playwright browser automation, OpenCV screen understanding, automated tests, and CI workflows.",
    highlights: [
      "Implemented wake/mute handling, task queues and execution recovery; added automated tests and CI workflows.",
    ],
    previewImage: "/projects/mr-friday-ai.svg",
    category: "AI Systems & Automation",
    accent: "blue",
    features: [
      "Real-time Gemini Live voice",
      "Wake/mute handling",
      "Multi-step task planning & queues",
      "Execution recovery & error handling",
      "Playwright browser control",
      "OpenCV screen understanding",
      "Local JSON long-term memory",
      "Automated tests & CI workflows",
    ],
    technologies: ["Python", "Gemini Live API", "Playwright", "OpenCV"],
    pipeline: [
      { label: "Wake / Mute", detail: "Double-clap wake activation and silence-based auto-mute handling" },
      { label: "Gemini Live", detail: "Streams real-time audio and tool calls via native audio API" },
      { label: "Task Queue", detail: "Plans multi-step tasks with retries, recovery, and local JSON memory" },
      { label: "OS & Browser", detail: "Runs Playwright browser automation, OpenCV vision, and desktop actions" },
    ],
    repoUrl: "https://github.com/SanketMaurya0408/friday-ai",
    repoLabel: "SanketMaurya0408/friday-ai",
    demoUrl: null,
    demoPlaceholderLabel: "Desktop App · Windows Python Runtime",
  },
  {
    id: "unknown-ai",
    title: "UNKNOWN AI",
    tagline: "Local-First AI Desktop Assistant",
    description:
      "Built a desktop AI companion with local and hosted model-provider options, offline voice features and a Python desktop-agent service.",
    architectureSummary:
      "Pairs a TypeScript/Electron/Node.js desktop shell and offline voice bridge with unified local and hosted provider routing plus a Python FastAPI desktop-agent service guarded by permission checks and explicit user confirmation for high-risk actions.",
    highlights: [
      "Implemented permission checks and explicit confirmation for high-risk actions, with automated checks across core components.",
    ],
    previewImage: "/projects/unknown-ai.svg",
    category: "Desktop AI & Safety",
    accent: "teal",
    features: [
      "Local & hosted model providers",
      "Offline voice features",
      "Python FastAPI desktop-agent service",
      "Permission checks for agent actions",
      "Explicit high-risk action confirmation",
      "Automated checks across core components",
    ],
    technologies: ["TypeScript", "Electron", "Node.js", "Python", "FastAPI"],
    pipeline: [
      { label: "Electron UI", detail: "Desktop companion shell with local/offline voice integration" },
      { label: "Model Router", detail: "Unified switching across local and hosted AI model providers" },
      { label: "Safety Gate", detail: "Permission checks and explicit confirmation for high-risk actions" },
      { label: "FastAPI Agent", detail: "Python desktop-agent service covered by automated core checks" },
    ],
    repoUrl: "https://github.com/SanketMaurya0408/Claude-open-source-project",
    repoLabel: "SanketMaurya0408/Claude-open-source-project",
    demoUrl: null,
    demoPlaceholderLabel: "Desktop App · Electron + FastAPI",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science — Machine Learning Specialization",
  institution: "Shobhit University, Meerut",
  location: "Meerut, Uttar Pradesh, India",
  expectedGraduation: "2027",
  cgpa: "7",
  status: "Expected 2027",
  focusAreas: [
    "Machine Learning",
    "Natural Language Processing",
    "Recommendation Systems",
    "AI Desktop Assistants",
    "Agent Workflows & Safety",
  ],
} as const;
