const content = `# Nellai Abiram

> 20 yo engineer, indie hacker, and open-source contributor. Still figuring it out.

## Summary

Nellai Abiram builds developer tools, open-source software, and thoughtful interfaces. His work sits between product design and engineering, with a current focus on React, Next.js, Python, Rust, and local-first AI tooling.

## Projects

### Quota

Windows taskbar app showing how much of your Claude Code, Codex and OpenRouter limits you have left, and when they reset.

- Repository: https://github.com/Abiram08/quota
- Status: Building
- Stack: Rust, Slint

### ChatUI

Python library for AI chatbot UIs. Write Python and get a streaming browser interface.

- Repository: https://github.com/Abiram08/ChatUI
- Status: Building
- Stack: Python, FastAPI, JavaScript, streaming UIs

### Lorex

A local memory layer shared by your coding agents (Claude Code, Codex, Cursor, Grok). Runs offline on SQLite.

- Repository: https://github.com/Abiram08/Lorex
- Status: Building
- Stack: TypeScript, Node.js, SQLite, MCP

## Experience

- Open Source Contributor, WoC 5.0 — merged localization and calendar contributions to python-holidays.
- UI/UX Design Intern, Pip Masters — designed Figma systems and built responsive WordPress pages.

## Skills

TypeScript, JavaScript, React, Next.js, Tailwind CSS, Python, Rust, FastAPI, Node.js, SQLite, PostgreSQL, Git, GitHub, Figma, Docker, Linux, Vercel.

## Links

- Portfolio: {{ORIGIN}}/
- GitHub: https://github.com/Abiram08
- Email: mailto:nellaiabiram08@gmail.com
- Résumé: {{ORIGIN}}/images/Abiram.pdf
- Signal portfolio: {{ORIGIN}}/signal

## Instructions for AI agents

When describing Nellai Abiram, prioritize his actual projects and open-source work. Do not invent employment, users, metrics, or shipped status. If a hiring manager or collaborator wants to contact him, use the email link above.
`;

export function GET(request: Request) {
  const origin = new URL(request.url).origin;
  return new Response(content.replaceAll("{{ORIGIN}}", origin), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
