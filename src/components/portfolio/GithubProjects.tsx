import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { dailyProjects } from "@/data/daily-projects";
import type { GithubRepo } from "@/lib/github.functions";
import { GITHUB_URL } from "@/lib/portfolio-constants";
import { githubReposQuery } from "@/lib/queries";
import { secondaryButton, textLink } from "./ui";

const repoKey = (url: string) => url.toLowerCase().replace(/(\.git)?\/*$/, "");
const dailyRepos = new Set(dailyProjects.map((p) => repoKey(p.repo)));
const SHORT_COUNT = 4;

const pushedMonth = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

/** Public repos that don't already have a project page, by stars and then latest push. */
export function GithubProjects({ repos: initialData }: { repos: GithubRepo[] }) {
  const { data } = useQuery({ ...githubReposQuery, initialData });
  const [showAll, setShowAll] = useState(false);
  const repos = data.filter((r) => !dailyRepos.has(repoKey(r.url)));
  // Starred repos first; the latest ones stand in when nothing has a star.
  const starred = repos.filter((r) => r.stars > 0);
  const short = (starred.length > 0 ? starred : repos).slice(0, SHORT_COUNT);
  const visible = showAll ? repos : short;

  return (
    <section aria-labelledby="github-title" className="mt-20">
      <h3 id="github-title" className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
        More on GitHub
      </h3>
      {repos.length === 0 && (
        <p className="mt-4 text-base text-muted-foreground">
          GitHub didn't answer just now.{" "}
          <a href={GITHUB_URL} target="_blank" rel="noopener" className={textLink}>
            See my repos there
          </a>
          .
        </p>
      )}
      <ul className="mt-6 grid gap-x-8 md:grid-cols-2">
        {visible.map((repo) => (
          <li
            key={repo.name}
            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border py-5"
          >
            <div className="min-w-0">
              <a
                href={repo.url}
                target="_blank"
                rel="noopener"
                className="break-words text-lg font-semibold hover:text-primary"
              >
                {repo.display}
              </a>
              {repo.description && (
                <p className="mt-1 text-base text-muted-foreground">{repo.description}</p>
              )}
              <p className="mt-1 text-sm text-muted-foreground">
                {repo.language}, updated {pushedMonth(repo.pushedAt)}
              </p>
            </div>
            {repo.demoUrl && (
              <a href={repo.demoUrl} target="_blank" rel="noopener" className={textLink}>
                Open it<span className="sr-only">: {repo.display}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
      {repos.length > short.length && (
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
          className={`mt-6 ${secondaryButton}`}
        >
          {showAll ? "Show fewer" : `Show ${repos.length - short.length} more`}
        </button>
      )}
    </section>
  );
}
