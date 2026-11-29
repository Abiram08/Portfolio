/**
 * Fallback for /open-source when the live GitHub search is unavailable
 * (rate limit, offline build). Live data from lib/github.ts wins.
 * Last synced from GitHub: 2026-11-14.
 */
export type PRState = "merged" | "open" | "closed";

export type PR = {
  title: string;
  repo: string;
  url: string;
  /** ISO date (YYYY-MM-DD) the PR was opened. */
  date: string;
  state: PRState;
};

export const STATIC_PRS: PR[] = [
  { title: "Add Rocket.Chat as a messaging platform", repo: "sandbox-quantum/switch", url: "https://github.com/sandbox-quantum/switch/pull/1791", date: "2026-11-07", state: "open" },
  { title: "fix: add validation for empty background dataset in KernelExplainer", repo: "shap/shap", url: "https://github.com/shap/shap/pull/4935", date: "2026-04-30", state: "closed" },
  { title: "Fix waterfall_legacy() to return Axes instead of Figure", repo: "shap/shap", url: "https://github.com/shap/shap/pull/4931", date: "2026-04-30", state: "closed" },
  { title: "fix: add schema constraints to MCP tool definitions", repo: "sktime/sktime-mcp", url: "https://github.com/sktime/sktime-mcp/pull/412", date: "2026-04-30", state: "closed" },
  { title: "fix: convert numpy types to Python native in predictions", repo: "sktime/sktime-mcp", url: "https://github.com/sktime/sktime-mcp/pull/406", date: "2026-04-30", state: "closed" },
  { title: "fix: replace removed -no-remote flag with -new-instance", repo: "firefox-devtools/vscode-firefox-debug", url: "https://github.com/firefox-devtools/vscode-firefox-debug/pull/396", date: "2026-04-03", state: "closed" },
  { title: "feat: add get_all() convenience method for auto-pagination", repo: "aiondemand/aiondemand", url: "https://github.com/aiondemand/aiondemand/pull/206", date: "2026-03-18", state: "closed" },
  { title: "Add Tibetan calendar generator", repo: "vacanza/holidays", url: "https://github.com/vacanza/holidays/pull/3330", date: "2026-03-15", state: "merged" },
  { title: "Add generator for Tibetan calendar holidays", repo: "vacanza/holidays", url: "https://github.com/vacanza/holidays/pull/3329", date: "2026-03-15", state: "closed" },
  { title: "Update India holidays: add Telugu language support", repo: "vacanza/holidays", url: "https://github.com/vacanza/holidays/pull/3303", date: "2026-03-01", state: "merged" },
  { title: "Update India holidays: add Tamil language support", repo: "vacanza/holidays", url: "https://github.com/vacanza/holidays/pull/3278", date: "2026-02-17", state: "merged" },
];

/** Shown when the live repo description can't be fetched. */
export const REPO_FALLBACK: Record<string, string> = {
  "vacanza/holidays": "Open world holidays framework for Python: country, regional and financial holidays.",
  "shap/shap": "A game theoretic approach to explain the output of any machine learning model.",
  "firefox-devtools/vscode-firefox-debug": "Debug web apps and browser extensions in Firefox from VS Code.",
};
