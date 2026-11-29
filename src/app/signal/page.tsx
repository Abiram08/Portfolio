import Link from "next/link";
import { ArrowUpRight, Braces, Database, GitBranch, Terminal } from "lucide-react";

const systems = [
  {
    name: "Quota",
    type: "USAGE_MONITOR",
    description: "A Windows taskbar app for how much of your AI coding limits are left.",
    stack: "Rust / Slint / Windows",
    href: "https://github.com/Abiram08/quota",
  },
  {
    name: "ChatUI",
    type: "STREAMING_INTERFACE",
    description: "A Python library that turns a function into a streaming chatbot UI.",
    stack: "Python / FastAPI / JavaScript",
    href: "https://github.com/Abiram08/ChatUI",
  },
  {
    name: "Lorex",
    type: "LOCAL_MEMORY",
    description: "One local memory shared by Claude Code, Codex, Cursor and Grok.",
    stack: "TypeScript / SQLite / MCP",
    href: "https://github.com/Abiram08/Lorex",
  },
] as const;

export const metadata = {
  title: "Backend engineering",
  description: "Backend engineering portfolio for Nellai Abiram.",
};

export default function BackendPortfolioPage() {
  return (
    <main className="backend-shell">
      <header className="backend-header">
        <div className="backend-topline">
          <Link href="/">← main portfolio</Link>
          <span>BACKEND / 001</span>
        </div>
        <div className="backend-hero">
          <div>
            <p className="backend-kicker">Nellai Abiram · 20 · India / IST</p>
            <h1>I build the systems behind useful products.</h1>
            <p className="backend-lede">
              Engineer focused on APIs, data, automation, and the unglamorous
              details that make software reliable.
            </p>
          </div>
          <div className="backend-status">
            <span className="status-dot" />
            <span>open to good problems</span>
          </div>
        </div>
      </header>

      <section className="backend-section">
        <div className="backend-section-title">
          <span>01 / SYSTEMS</span>
          <span>selected work</span>
        </div>
        <div className="backend-projects">
          {systems.map((system) => (
            <a
              key={system.name}
              href={system.href}
              target="_blank"
              rel="noopener noreferrer"
              className="backend-project"
            >
              <div className="backend-project-mark"><Terminal size={16} /></div>
              <div className="backend-project-main">
                <div className="backend-project-heading">
                  <h2>{system.name}</h2>
                  <ArrowUpRight size={15} />
                </div>
                <p>{system.description}</p>
                <span>{system.type} · {system.stack}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="backend-section">
        <div className="backend-section-title">
          <span>02 / PRIMITIVES</span>
          <span>things I reach for</span>
        </div>
        <div className="backend-primitives">
          <div><Braces size={16} /><span>APIs & services</span><small>FastAPI · Node.js · REST</small></div>
          <div><Database size={16} /><span>Data & storage</span><small>SQLite · PostgreSQL · MongoDB</small></div>
          <div><GitBranch size={16} /><span>Delivery & tooling</span><small>Git · Docker · Linux</small></div>
        </div>
      </section>

      <section className="backend-section backend-split">
        <div>
          <div className="backend-section-title"><span>03 / EXPERIENCE</span></div>
          <p><strong>Open Source Contributor</strong><br />WoC 5.0 · Python holidays / 2026</p>
          <p><strong>UI/UX Design Intern</strong><br />Pip Masters · 2025</p>
        </div>
        <div>
          <div className="backend-section-title"><span>04 / CONTACT</span></div>
          <p className="backend-links">
            <a href="https://github.com/Abiram08" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="mailto:nellaiabiram08@gmail.com">Email</a>
            <a href="/images/Abiram.pdf">Résumé</a>
            <a href="/llms.txt">llms.txt</a>
          </p>
        </div>
      </section>
    </main>
  );
}
