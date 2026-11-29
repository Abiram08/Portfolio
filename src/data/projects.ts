/**
 * Projects
 * ----------------------------------------------------------------------------
 * kind "tool"     → things built to be used (cards on /projects, home shows featured)
 * kind "learning" → builds made to understand how something works (compact rows)
 *
 * Cards show `screenshot` when the project has a real UI; otherwise
 * ProjectPreview draws a monochrome sample UI keyed by slug.
 */

export type ProjectKind = "tool" | "learning";
export type ProjectStatus = "live" | "building" | "not-started" | "shipped" | "archived";

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  /** Short category shown next to the name, e.g. "CLI · MCP". */
  category: string;
  tagline: string;
  status: ProjectStatus;
  year: string;
  stack: string[];
  repo: string;
  website?: string;
  /** Real UI screenshot. Projects without one get a code-drawn sample UI (ProjectPreview). */
  screenshot?: string;
  featured?: boolean;
  overview: string[];
  /** Ordered "how it works" steps. */
  steps?: { title: string; body: string }[];
  highlights?: string[];
  /** For learning builds: what the build was meant to teach. */
  learned?: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "lorex",
    name: "Lorex",
    kind: "tool",
    category: "CLI · MCP",
    tagline: "A local memory layer shared by your coding agents.",
    status: "building",
    year: "2026",
    stack: ["TypeScript", "Node.js", "SQLite", "MCP"],
    repo: "https://github.com/Abiram08/Lorex",
    screenshot: "/images/projects/lorex.png",
    featured: true,
    overview: [
      "Coding agents forget everything between sessions. Lorex gives a project one stable workspace and one local SQLite memory that Claude Code, Codex, Cursor, OpenCode and Grok Build all share, so a later agent can recall prior work without replaying entire transcripts.",
      "No account, no API key, no hosted database. Storage, retrieval, source receipts and temporal history all run locally. Optional models can improve extraction, but nothing depends on them.",
    ],
    steps: [
      {
        title: "Capture",
        body: "Lifecycle hooks record prompts and responses as agents work. No resident service, no browser.",
      },
      {
        title: "Redact & chunk",
        body: "Transcripts are normalized into exact evidence chunks with session, agent and timestamp attribution.",
      },
      {
        title: "Distill",
        body: "User-grounded facts, agent-reported episodes and repeated patterns are kept apart, never blended into one belief.",
      },
      {
        title: "Recall",
        body: "Token-bounded context is injected into the next prompt, or pulled on demand through MCP.",
      },
    ],
    highlights: [
      "One command: `lorex` installs MCP, hooks and guidance for five agents, idempotently, without clobbering existing config.",
      "Evidence vs. belief: every derived memory cites the transcript chunks it came from.",
      "Corrections extend a fact's version chain instead of silently overwriting it.",
      "Low-confidence patterns wait for human review with `lorex reviews` before they become truth.",
    ],
  },
  {
    slug: "quota",
    name: "Quota",
    kind: "tool",
    category: "Windows app",
    tagline: "How much of your AI coding limits you have left, and when they reset.",
    status: "building",
    year: "2026",
    stack: ["Rust", "Slint"],
    repo: "https://github.com/Abiram08/quota",
    screenshot: "/images/projects/quota.png",
    featured: true,
    overview: [
      "A tiny Windows app that sits quietly in the corner and answers one question: how much of my AI coding limit is left, and when does it come back?",
      "Written in Rust, with the popup built in Slint, a native declarative UI toolkit, so it starts instantly and stays light in the background. Full write-up coming once the first release ships.",
    ],
  },
  {
    slug: "chatui",
    name: "ChatUI",
    kind: "tool",
    category: "Python library",
    tagline: "Write Python, get a streaming chat interface in the browser.",
    status: "building",
    year: "2026",
    stack: ["Python", "FastAPI", "JavaScript"],
    repo: "https://github.com/Abiram08/ChatUI",
    screenshot: "/images/projects/chatui.webp",
    overview: [
      "A Python package that gives any AI chatbot a polished browser interface. You write Python; the UI handles itself.",
    ],
    highlights: [
      "`from chatui import chat; chat()` is the whole setup.",
      "Groq, OpenAI, Anthropic and Ollama providers.",
      "Tools, custom reply handlers and streaming out of the box.",
    ],
  },
  /* ── Learning builds ───────────────────────────────────────────── */
  {
    slug: "hush",
    name: "Hush",
    kind: "learning",
    category: "URL shortener",
    tagline: "A URL shortener rebuilt in Rust to learn how real services hold up.",
    status: "building",
    year: "2026",
    stack: ["Rust", "Axum", "PostgreSQL", "Redis", "Docker"],
    repo: "https://github.com/Abiram08/URL-Shortner",
    screenshot: "/images/projects/hush.png",
    overview: [
      "I rebuilt a simple shortener in Rust to learn how a production-shaped service combines PostgreSQL, Redis caching, rate limiting and durable analytics on Axum + Tokio.",
    ],
    learned: [
      "Cache-aside reads with Redis and a Postgres fallback",
      "Lua-atomic rate limiting shared across instances",
      "Collision-free base62 codes from SERIAL IDs",
      "Outbox pattern for durable click analytics",
      "Health checks, Prometheus metrics and graceful shutdown",
    ],
  },
];

/**
 * Simple Icons slug + a hex that reads on both themes (dark brand colors are
 * lifted so they don't vanish on the warm-black background). Missing → text.
 */
export const STACK_ICONS: Record<string, { icon: string; color: string }> = {
  TypeScript: { icon: "typescript", color: "3178C6" },
  JavaScript: { icon: "javascript", color: "F7DF1E" },
  "Node.js": { icon: "nodedotjs", color: "5FA04E" },
  SQLite: { icon: "sqlite", color: "5BA4D8" },
  MCP: { icon: "modelcontextprotocol", color: "ffffff" },
  Rust: { icon: "rust", color: "ffffff" },
  Slint: { icon: "slint", color: "4BA0E6" },
  Python: { icon: "python", color: "4B8BBE" },
  FastAPI: { icon: "fastapi", color: "009688" },
  "Obsidian API": { icon: "obsidian", color: "8B6CEF" },
  Axum: { icon: "tokio", color: "ffffff" },
  PostgreSQL: { icon: "postgresql", color: "6D93E0" },
  Redis: { icon: "redis", color: "FF4438" },
  Docker: { icon: "docker", color: "2496ED" },
  OpenSearch: { icon: "opensearch", color: "3D8BD6" },
};

export const TOOLS = PROJECTS.filter((p) => p.kind === "tool");
export const LEARNING = PROJECTS.filter((p) => p.kind === "learning");

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: "Live",
  building: "Building",
  "not-started": "Not started",
  shipped: "Shipped",
  archived: "Archived",
};
