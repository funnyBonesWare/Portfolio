import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Suspense, useState } from "react";
import type { GithubRepo } from "@/lib/github.functions";
import { GITHUB_URL, openTopLevel } from "@/lib/portfolio-constants";
import { githubReposQuery } from "@/lib/queries";
import { dailyProjects } from "@/data/daily-projects";
import { textLink } from "./ui";

const repoKey = (url: string) => url.toLowerCase().replace(/(\.git)?\/*$/, "");
const dailyRepos = new Set(dailyProjects.map((p) => repoKey(p.repo)));

function repoStat(repo: GithubRepo): string {
  const bits: string[] = [];
  if (repo.stars > 0) bits.push(`★ ${repo.stars}`);
  if (repo.forks > 0) bits.push(`⑂ ${repo.forks}`);
  bits.push(
    new Date(repo.pushedAt).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }),
  );
  return bits.join("  ·  ");
}

function FeaturedProject({ p }: { p: GithubRepo }) {
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden border border-white/10 bg-surface p-8 transition-all duration-300 hover:border-mint/40 sm:p-10">
      <div className="absolute inset-0 grid-bg opacity-20 transition-opacity group-hover:opacity-40" />
      <div className="absolute -right-16 -top-16 size-56 rounded-full bg-mint/15 blur-3xl transition-opacity group-hover:opacity-80" />
      <div className="relative">
        <div className="flex items-center justify-between text-xs">
          <span className="text-mint">{p.language}</span>
          <a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.display} on GitHub`}
            className="text-muted-foreground transition-colors hover:text-mint"
          >
            Code ↗
          </a>
        </div>
        <h3 className="mt-6 break-words text-3xl font-light tracking-tight sm:text-4xl">
          <a href={p.url} target="_blank" rel="noreferrer" className="hover:text-mint">
            {p.display}
          </a>
        </h3>
        {p.description && (
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {p.description}
          </p>
        )}
        {p.demoUrl && (
          <a
            href={p.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="relative mt-6 inline-flex items-center gap-2 border border-mint/50 bg-mint/10 px-4 py-2 text-xs text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
          >
            Live demo
            <span>↗</span>
          </a>
        )}
      </div>
      <div className="relative mt-10 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <span className="min-w-0 break-all">github.com/funnyBonesWare/{p.name}</span>
        <span className="text-mint">{repoStat(p)}</span>
      </div>
    </article>
  );
}

function SubProject({ p }: { p: GithubRepo }) {
  return (
    <article className="group flex min-w-0 flex-col justify-between border border-white/10 bg-surface p-6 transition-colors hover:border-mint/40">
      <div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-mint">{p.language}</span>
          <a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.display} on GitHub`}
            className="text-muted-foreground transition-colors hover:text-mint"
          >
            Code ↗
          </a>
        </div>
        <h3 className="mt-4 break-words text-lg font-medium tracking-tight">
          <a href={p.url} target="_blank" rel="noreferrer" className="hover:text-mint">
            {p.display}
          </a>
        </h3>
        {p.description ? (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {p.description}
          </p>
        ) : null}
        {p.demoUrl && (
          <a
            href={p.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs text-mint hover:underline"
          >
            Live demo ↗
          </a>
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="min-w-0 break-all">/{p.name}</span>
        <span>{repoStat(p)}</span>
      </div>
    </article>
  );
}

function ProjectsSkeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="h-72 animate-pulse border border-white/10 bg-surface/40 lg:col-span-2" />
      <div className="grid gap-4">
        <div className="h-32 animate-pulse border border-white/10 bg-surface/40" />
        <div className="h-32 animate-pulse border border-white/10 bg-surface/40" />
      </div>
    </div>
  );
}

function ProjectsList({ initialData }: { initialData: GithubRepo[] }) {
  const { data } = useSuspenseQuery({ ...githubReposQuery, initialData });
  const [showAll, setShowAll] = useState(false);

  if (!data || data.length === 0) {
    return (
      <div className="border border-dashed border-white/15 bg-surface/40 p-8 text-center text-sm text-muted-foreground">
        Couldn't reach GitHub right now. Browse repos directly at{" "}
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={textLink}>
          github.com/funnyBonesWare
        </a>
        .
      </div>
    );
  }

  const repos = data.filter((r) => !dailyRepos.has(repoKey(r.url)));
  if (repos.length === 0) {
    return <p className="text-sm text-muted-foreground">All public repos are listed above.</p>;
  }

  const starred = repos.filter((r) => r.stars > 0);
  // Fallback: if no starred repos yet, show the 4 most recent so the section isn't empty
  const defaultRepos = starred.length > 0 ? starred : repos.slice(0, 4);
  const visible = showAll ? repos : defaultRepos;
  const hiddenCount = repos.length - visible.length;

  const [featured, ...rest] = visible;
  const visibleRest = rest.slice(0, 3);

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <FeaturedProject p={featured} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {visibleRest.slice(0, 2).map((p) => (
            <SubProject key={p.name} p={p} />
          ))}
        </div>
        {visibleRest[2] && (
          <div className="lg:col-span-3">
            <SubProject p={visibleRest[2]} />
          </div>
        )}
        {showAll && rest.slice(3).map((p) => <SubProject key={p.name} p={p} />)}
      </div>

      {hiddenCount > 0 && !showAll && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="group inline-flex items-center gap-2 border border-mint/40 bg-mint/5 px-5 py-3 text-xs text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
          >
            Show {hiddenCount} more {hiddenCount === 1 ? "repo" : "repos"}
            <span className="transition-transform group-hover:translate-x-0.5">↓</span>
          </button>
        </div>
      )}
      {showAll && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className="text-xs text-muted-foreground hover:text-mint"
          >
            Show less ↑
          </button>
        </div>
      )}
    </>
  );
}

function ProjectsRefreshButton() {
  const qc = useQueryClient();
  return (
    <button
      type="button"
      onClick={() => qc.invalidateQueries({ queryKey: ["github-repos"] })}
      className="min-h-11 px-2 text-sm text-mint hover:underline"
    >
      Refresh<span className="sr-only"> GitHub list</span>
    </button>
  );
}

export function GithubProjects({ repos }: { repos: GithubRepo[] }) {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-2xl font-light tracking-tight">On GitHub</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            From{" "}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              onClick={openTopLevel(GITHUB_URL)}
              className={textLink}
            >
              github.com/funnyBonesWare
            </a>
            , ranked by stars and recency, refreshed every few minutes.
          </p>
        </div>
        <ProjectsRefreshButton />
      </div>
      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectsList initialData={repos} />
      </Suspense>
    </div>
  );
}
