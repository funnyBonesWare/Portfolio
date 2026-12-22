import { createServerFn } from "@tanstack/react-start";

export type GithubRepo = {
  name: string;
  display: string;
  url: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  pushedAt: string;
  homepage: string | null;
  topics: string[];
  demoUrl: string | null;
};

const GITHUB_USER = "funnyBonesWare";
const GITHUB_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated&type=owner`;

// Repos to hide (forks, archived experiments, etc.)
const HIDE = new Set<string>(["Portfolio"]); // this site

function prettify(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

type RawRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  homepage: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  private: boolean;
};

const GH_HEADERS: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "Portfolio Site",
  "X-GitHub-Api-Version": "2022-11-28",
};

const BAD_DEMO_HOSTS = ["github.com", "github.io/funnybonesware"]; // exclude self-links

function isLikelyDemoUrl(url: string): boolean {
  try {
    const u = new URL(url);
    if (u.protocol !== "http:" && u.protocol !== "https:") return false;
    const host = u.host.toLowerCase();
    if (host === "github.com" || host.endsWith(".github.com")) return false;
    if (host.includes("shields.io") || host.includes("badge")) return false;
    if (/\.(png|jpe?g|gif|svg|webp)$/i.test(u.pathname)) return false;
    return true;
  } catch {
    return false;
  }
}

function extractDemoFromReadme(md: string): string | null {
  // 1) Markdown links whose label mentions demo / live / preview / website
  const linkRe = /\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  const labelHints = /(demo|live|preview|try it|website|deployed|visit|launch)/i;
  let m: RegExpExecArray | null;
  while ((m = linkRe.exec(md))) {
    const [, label, href] = m;
    if (labelHints.test(label) && isLikelyDemoUrl(href)) return href;
  }
  // 2) Plain-text patterns: "Demo: URL", "Demo -> URL", "Live: URL", etc.
  const plainRe = /(demo|live|preview|website|deployed)\b[^\n]{0,40}?(https?:\/\/[^\s)>\]]+)/gi;
  while ((m = plainRe.exec(md))) {
    if (isLikelyDemoUrl(m[2])) return m[2];
  }
  // 3) Section labeled Demo / Live / Preview — first URL after it
  const sectionRe = /(?:^|\n)\s*#{1,6}\s*(demo|live|preview|website)[^\n]*\n([\s\S]{0,400})/i;
  const sec = md.match(sectionRe);
  if (sec) {
    const urls = sec[2].match(/https?:\/\/[^\s)>\]]+/g) ?? [];
    for (const u of urls) if (isLikelyDemoUrl(u)) return u;
  }
  return null;
}

async function fetchDemoUrl(repo: string, homepage: string | null): Promise<string | null> {
  if (homepage && isLikelyDemoUrl(homepage)) return homepage;
  try {
    // raw.githubusercontent.com doesn't count against the API's 60 requests/hour limit.
    const res = await fetch(
      `https://raw.githubusercontent.com/${GITHUB_USER}/${repo}/HEAD/README.md`,
    );
    if (!res.ok) return null;
    const md = await res.text();
    return extractDemoFromReadme(md);
  } catch {
    return null;
  }
}

export const getGithubRepos = createServerFn({ method: "GET" }).handler(
  async (): Promise<GithubRepo[]> => {
    try {
      const res = await fetch(GITHUB_API, { headers: GH_HEADERS });
      if (!res.ok) return [];
      const raw = (await res.json()) as RawRepo[];
      const filtered = raw
        .filter((r) => !r.fork && !r.archived && !r.private && !HIDE.has(r.name))
        .sort((a, b) => {
          if (b.stargazers_count !== a.stargazers_count) {
            return b.stargazers_count - a.stargazers_count;
          }
          return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
        });

      // Fetch demo URL for top 10 only — keeps page loads fast.
      const TOP = 10;
      const demoUrls = await Promise.all(
        filtered.slice(0, TOP).map((r) => fetchDemoUrl(r.name, r.homepage)),
      );

      return filtered.map((r, i) => ({
        name: r.name,
        display: prettify(r.name),
        url: r.html_url,
        description: r.description ?? "",
        language: r.language ?? "Code",
        stars: r.stargazers_count,
        forks: r.forks_count,
        pushedAt: r.pushed_at,
        homepage: r.homepage,
        topics: r.topics ?? [],
        demoUrl: i < TOP ? (demoUrls[i] ?? null) : null,
      }));
    } catch {
      return [];
    }
  },
);
