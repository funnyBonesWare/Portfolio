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
};

const GITHUB_USER = "funnyBonesWare";
const GITHUB_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated&type=owner`;

// Repos to hide (forks, archived experiments, etc.)
const HIDE = new Set<string>([]);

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

export const getGithubRepos = createServerFn({ method: "GET" }).handler(
  async (): Promise<GithubRepo[]> => {
    try {
      const res = await fetch(GITHUB_API, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "Lovable Portfolio Bot",
          "X-GitHub-Api-Version": "2022-11-28",
        },
      });
      if (!res.ok) return [];
      const raw = (await res.json()) as RawRepo[];
      return raw
        .filter((r) => !r.fork && !r.archived && !r.private && !HIDE.has(r.name))
        .sort((a, b) => {
          // Stars first, then most recent push
          if (b.stargazers_count !== a.stargazers_count) {
            return b.stargazers_count - a.stargazers_count;
          }
          return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
        })
        .map((r) => ({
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
        }));
    } catch {
      return [];
    }
  },
);
