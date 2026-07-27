export type StackItem = {
  icon: string;
  color: string;
  name: string;
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
  stack: StackItem[];
  repo: string;
  website?: string;
  screenshot: string;
  stage: string;
  stars: number | null;
  status: "building" | "live" | "shipped" | "wip";
  featured: boolean;
  badge?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "scaff",
    tagline: "Pi-simple Harness research agent",
    description:
      "Rust CLI research agent. Four tools, one loop, cited answers with confidence. Corpus-first Harness Q&A — Markdown reports, not generated code.",
    bullets: [
      "One agent loop — LLM calls tools until finish",
      "Four tools: search_corpus · web_search · fetch_url · finish",
      "ask / compare / howto with source citations",
    ],
    stack: [
      { icon: "rust", color: "ffffff", name: "Rust" },
    ],
    repo: "https://github.com/Abiram08/scaff",
    screenshot: "/images/projects/scaff.svg",
    stage:
      "radial-gradient(ellipse 100% 90% at 50% 0%, var(--orange-25), transparent 60%), var(--bg-elevated)",
    stars: null,
    status: "building",
    featured: true,
  },
  {
    name: "ChatUI",
    tagline: "Python library for AI chatbot UIs",
    description:
      "A simple Python library for building AI chatbot UIs. No React, no frontend build — write Python, get a streaming browser chat interface.",
    bullets: [
      "from chatui import chat; chat()",
      "Groq, OpenAI, Anthropic, Ollama",
      "Tools, custom reply handlers, streaming",
    ],
    stack: [
      { icon: "python", color: "3776AB", name: "Python" },
      { icon: "fastapi", color: "009688", name: "FastAPI" },
      { icon: "javascript", color: "F7DF1E", name: "JavaScript" },
    ],
    repo: "https://github.com/Abiram08/ChatUI",
    screenshot: "/images/projects/chatUI.png",
    stage:
      "radial-gradient(ellipse 100% 90% at 50% 0%, var(--blue-25), transparent 60%), var(--bg-elevated)",
    stars: null,
    status: "building",
    featured: true,
  },
  {
    name: "ContextVault",
    tagline: "Local MCP memory for coding agents",
    description:
      "Local MCP memory with a small-codebase context engine. SQLite + FTS5 on your machine — start, remember, recall. Fully Python. No cloud.",
    bullets: [
      "Three MCP tools: start · remember · recall",
      "FTS5 multi-signal ranking, no embeddings",
      "Session context packs for Claude, Cursor, OpenCode",
    ],
    stack: [
      { icon: "python", color: "3776AB", name: "Python" },
      { icon: "sqlite", color: "003B57", name: "SQLite" },
    ],
    repo: "https://github.com/Abiram08/context-mem",
    screenshot: "/images/projects/context-mem.svg",
    stage:
      "radial-gradient(ellipse 100% 90% at 50% 0%, color-mix(in srgb, var(--fg) 8%, transparent), transparent 60%), var(--bg-elevated)",
    stars: null,
    status: "building",
    featured: true,
  },
];
