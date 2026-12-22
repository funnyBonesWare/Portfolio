import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Suspense, useState } from "react";
import {
  Cloud,
  Database,
  GitPullRequest,
  KanbanSquare,
  Route as RouteIcon,
  Sigma,
  Table2,
  Users,
} from "lucide-react";
import { PORTRAIT_URL, RESUME_URL } from "@/lib/assets";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { getGithubRepos, type GithubRepo } from "@/lib/github.functions";
import { getMediumPosts, type MediumPost } from "@/lib/medium.functions";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  MEDIUM_URL,
  PHONE,
  openTopLevel,
} from "@/lib/portfolio-constants";

const mediumPostsQuery = queryOptions({
  queryKey: ["medium-posts"],
  // An empty result means the fetch failed: keep what we already have.
  queryFn: async ({ client }) => {
    const posts = await getMediumPosts();
    return posts.length > 0
      ? posts
      : (client.getQueryData<MediumPost[]>(["medium-posts"]) ?? posts);
  },
  staleTime: 1000 * 60 * 10,
  gcTime: 1000 * 60 * 60,
});

const githubReposQuery = queryOptions({
  queryKey: ["github-repos"],
  queryFn: async ({ client }) => {
    const repos = await getGithubRepos();
    return repos.length > 0
      ? repos
      : (client.getQueryData<GithubRepo[]>(["github-repos"]) ?? repos);
  },
  staleTime: 1000 * 60,
  gcTime: 1000 * 60 * 60,
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sahil Siddiqui — Senior Frontend Developer" },
      {
        name: "description",
        content:
          "Senior Frontend Developer & JavaScript Architect (6+ years). React, TypeScript, AWS. Building scalable, high-performance web apps from Bengaluru.",
      },
      { property: "og:title", content: "Sahil Siddiqui — Senior Frontend Developer" },
      {
        property: "og:description",
        content:
          "6+ years architecting React/TypeScript apps. Real-time analytics on 1M+ records for 20+ enterprise clients.",
      },
    ],
  }),
  // Returned so the browser hydrates with the server's data instead of refetching it.
  loader: async ({ context }) => {
    const [posts, repos] = await Promise.all([
      context.queryClient.ensureQueryData(mediumPostsQuery),
      context.queryClient.ensureQueryData(githubReposQuery),
    ]);
    return { posts, repos };
  },
  // Let Netlify's CDN reuse the page, but never one where a fetch failed.
  headers: ({ loaderData }): Record<string, string> =>
    loaderData?.posts.length && loaderData.repos.length
      ? {
          "Netlify-CDN-Cache-Control":
            "public, durable, s-maxage=600, stale-while-revalidate=86400",
        }
      : {},
  component: Home,
});

// =========================================================================
// Hero — editorial masthead + colophon
// =========================================================================

const HERO_METRICS: Array<{ label: string; value: string; unit?: string; blurb: string }> = [
  { label: "Experience", value: "6+", unit: "years", blurb: "Shipping React in production since 2019." },
  { label: "Enterprise clients", value: "20+", blurb: "Total Energy, Alfanar, Adani, Toronto Hydro." },
  { label: "Real-time scale", value: "1M+", unit: "records", blurb: "Live dashboards on AG Grid + virtualization." },
  { label: "Component system", value: "30+", unit: "primitives", blurb: "MUI / R-Suite design system in TS." },
];

function HeroSection() {
  return (
    <section id="top" className="relative scroll-mt-24">
      {/* Top folio rail */}
      <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
        <span className="flex items-center gap-3">
          <span className="inline-block size-1.5 rounded-full bg-mint live-dot" />
          <span className="text-mint">Available — Senior / Staff Frontend</span>
        </span>
        <span className="hidden sm:inline">01 — Cover</span>
      </div>

      {/* Editorial split: headline + colophon */}
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        {/* Headline column */}
        <div className="relative">
          <h1 className="text-balance text-5xl font-light leading-[0.95] tracking-[-0.02em] sm:text-7xl md:text-[5.5rem] lg:text-[6.5rem]">
            Senior <span className="italic font-extralight text-mint">frontend</span>
            <br />
            engineer shipping
            <br />
            <span className="text-mint-gradient italic font-light">high-velocity</span>
            <br />
            software.
          </h1>
          <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            I'm <span className="text-foreground">Sahil</span> — 6+ years architecting React &amp;
            TypeScript apps, working remotely from Bengaluru. Currently leading the frontend at{" "}
            <span className="text-foreground">Elocity</span> for a real-time EV charging platform
            used by <span className="text-foreground">20+ global operators</span> including Total
            Energies, Adani, and Toronto Hydro.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={RESUME_URL}
              download="Sahil_Siddiqui_Resume.pdf"
              className="inline-flex items-center gap-2 bg-mint px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Download Resume ↓
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-mint/40 bg-mint/5 px-5 py-3 text-sm font-medium text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
            >
              Hire me →
            </a>
          </div>
        </div>

        {/* Colophon sidebar — editorial meta block */}
        <aside className="lg:pt-4">
          <div className="border-t border-white/15 pt-6">
            {/* Portrait crop */}
            <div className="relative mb-8 overflow-hidden border border-white/10 bg-surface">
              <div className="absolute inset-0 grid-bg opacity-30" />
              <img
                src={PORTRAIT_URL}
                alt="Sahil Siddiqui — Senior Frontend Developer"
                width={320}
                height={400}
                loading="eager"
                className="relative aspect-[4/5] w-full object-cover object-top grayscale-[0.15] transition-all duration-500 hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                <span>SS — Portrait</span>
                <span className="text-mint">Bengaluru / IST</span>
              </div>
            </div>

            {/* Colophon facts */}
            <dl className="space-y-3 font-mono text-xs">
              {[
                ["Role", "Senior Frontend Engineer"],
                ["Location", "Bengaluru, India (IST)"],
                ["Current", "Elocity Technologies"],
                ["Stack", "React · TypeScript · AWS"],
                ["Notice", "2 months"],
                ["Open to", "Senior / Staff · Remote"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[7rem_1fr] items-baseline gap-3 border-b border-white/5 pb-3"
                >
                  <dt className="uppercase tracking-[0.22em] text-muted-foreground">{k}</dt>
                  <dd className="text-foreground/90">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      {/* Editorial metric strip */}
      <div className="mt-20 border-y border-white/10 py-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:divide-x md:divide-white/10">
          {HERO_METRICS.map((m) => (
            <div key={m.label} className="md:px-6 md:first:pl-0 md:last:pr-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                {m.label}
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-light text-mint sm:text-6xl">{m.value}</span>
                {m.unit && <span className="text-xs text-muted-foreground">{m.unit}</span>}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{m.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// Work — numbered editorial entries
// =========================================================================

type Role = {
  num: string;
  years: string;
  location: string;
  title: string;
  company: string;
  bullets: ReadonlyArray<React.ReactNode>;
  tags: ReadonlyArray<string>;
};

const ROLES: ReadonlyArray<Role> = [
  {
    num: "01",
    years: "2022 — Present",
    location: "Bengaluru / Remote",
    title: "Senior Frontend Developer",
    company: "Elocity Technologies",
    bullets: [
      <>
        Spearheaded the EV Admin Dashboard adopted by{" "}
        <span className="text-foreground">20+ Charge Point Operators</span> (Total Energies,
        Alfanar, Adani, Toronto Hydro).
      </>,
      <>
        Architected <span className="text-foreground">30+ reusable components</span> with
        Material-UI, AG Grid and Chart.js — real-time analytics across 1M+ records.
      </>,
      <>Boosted build performance 3× and cut bundle size by 10MB via code splitting and profiling.</>,
      <>Mentored a team of 2, drove 25% faster delivery and cut production bugs by 50%.</>,
      <>
        Adopted AI-assisted tooling (Cursor, CodeRabbit) — 30% less debugging time, 40% faster
        delivery.
      </>,
    ],
    tags: ["React", "TypeScript", "MUI", "AG Grid", "AWS", "Design System"],
  },
  {
    num: "02",
    years: "2019 — 2022",
    location: "Bengaluru",
    title: "Project Engineer",
    company: "Wipro",
    bullets: [
      <>
        Migrated a <span className="text-foreground">Fortune 500</span> client's legacy .NET stack
        to React — 30% perf gain, 20% fewer bugs.
      </>,
      <>Reduced page load from 3.5s to 2.8s (20% improvement).</>,
      <>
        Integrated REST APIs into React UI — resolved 100+ production issues, dropped
        user-reported errors by 40%.
      </>,
    ],
    tags: ["React", "Redux", ".NET migration", "REST"],
  },
];

function WorkSection() {
  return (
    <section id="work" className="mt-32 scroll-mt-24">
      <PageHeader
        eyebrow="02 — Work"
        title={
          <>
            Experience<span className="text-mint">.</span>
          </>
        }
        description="Senior frontend roles shipping production React across enterprise EV, energy, and Fortune 500 platforms."
        right="Two roles / six years"
      />

      <div>
        {ROLES.map((role, idx) => (
          <article
            key={role.num}
            className={`grid gap-8 py-10 md:grid-cols-[7rem_1fr_auto] ${
              idx > 0 ? "border-t border-white/10" : ""
            }`}
          >
            {/* Year rail */}
            <div className="md:pt-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-mint">
                {role.num}
              </div>
              <div className="mt-3 font-mono text-xs text-foreground/90">{role.years}</div>
              <div className="mt-1 font-mono text-[11px] text-muted-foreground">
                {role.location}
              </div>
            </div>

            {/* Body */}
            <div className="min-w-0">
              <h3 className="text-2xl font-light tracking-tight sm:text-3xl">
                {role.title}{" "}
                <span className="text-muted-foreground">at</span>{" "}
                <span className="text-mint">{role.company}</span>
              </h3>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {role.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {role.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Trailing folio */}
            <div className="hidden font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground md:block">
              {String(idx + 1).padStart(2, "0")} / {String(ROLES.length).padStart(2, "0")}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// =========================================================================
// Projects — auto-synced from GitHub
// =========================================================================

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
    <article className="group relative flex flex-col justify-between overflow-hidden border border-white/10 bg-surface p-8 transition-all duration-300 hover:border-mint/40 sm:p-10">
      <div className="absolute inset-0 grid-bg opacity-20 transition-opacity group-hover:opacity-40" />
      <div className="absolute -right-16 -top-16 size-56 rounded-full bg-mint/15 blur-3xl transition-opacity group-hover:opacity-80" />
      <div className="relative">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em]">
          <span className="text-mint">Featured — {p.language}</span>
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
        <h3 className="mt-6 text-3xl font-light tracking-tight sm:text-4xl">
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
            className="relative mt-6 inline-flex items-center gap-2 border border-mint/50 bg-mint/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
          >
            Live demo
            <span>↗</span>
          </a>
        )}
      </div>
      <div className="relative mt-10 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-muted-foreground/80">
        <span>github.com/funnyBonesWare/{p.name}</span>
        <span className="text-mint/80">{repoStat(p)}</span>
      </div>
    </article>
  );
}

function SubProject({ p }: { p: GithubRepo }) {
  return (
    <article className="group flex flex-col justify-between border border-white/10 bg-surface p-6 transition-colors hover:border-mint/40">
      <div>
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em]">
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
        <h3 className="mt-4 text-lg font-medium tracking-tight">
          <a href={p.url} target="_blank" rel="noreferrer" className="hover:text-mint">
            {p.display}
          </a>
        </h3>
        {p.description ? (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {p.description}
          </p>
        ) : (
          <p className="mt-3 text-sm italic text-muted-foreground/60">No description.</p>
        )}
        {p.demoUrl && (
          <a
            href={p.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mint hover:underline"
          >
            Live demo ↗
          </a>
        )}
      </div>
      <div className="mt-6 flex items-center justify-between font-mono text-[10px] text-muted-foreground/70">
        <span>/{p.name}</span>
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

function ProjectsList() {
  const { repos: initialData } = Route.useLoaderData();
  const { data: repos } = useSuspenseQuery({ ...githubReposQuery, initialData });
  const [showAll, setShowAll] = useState(false);

  if (!repos || repos.length === 0) {
    return (
      <div className="border border-dashed border-white/15 bg-surface/40 p-8 text-center text-sm text-muted-foreground">
        Couldn't reach GitHub right now. Browse repos directly at{" "}
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="text-mint hover:underline"
        >
          github.com/funnyBonesWare
        </a>
        .
      </div>
    );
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
        <div className="lg:col-span-2">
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
        {showAll &&
          rest.slice(3).map((p) => (
            <SubProject key={p.name} p={p} />
          ))}
      </div>

      {hiddenCount > 0 && !showAll && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="group inline-flex items-center gap-2 border border-mint/40 bg-mint/5 px-5 py-3 font-mono text-xs uppercase tracking-[0.22em] text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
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
            className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground hover:text-mint"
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
      onClick={() =>
        qc.invalidateQueries({ queryKey: ["github-repos"] })
      }
      className="text-xs uppercase tracking-widest text-mint hover:underline"
    >
      Refresh
    </button>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="mt-32 scroll-mt-24">
      <PageHeader
        eyebrow="03 — Build"
        title={
          <>
            Selected projects<span className="text-mint">.</span>
          </>
        }
        description={
          <>
            Auto-synced from{" "}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              onClick={openTopLevel(GITHUB_URL)}
              className="text-mint hover:underline"
            >
              github.com/funnyBonesWare
            </a>
            {" "}— ranked by stars and recency, refreshed every minute.
          </>
        }
        right={
          <div className="flex items-center gap-3">
            <span>Live · GitHub API</span>
            <ProjectsRefreshButton />
          </div>
        }
      />
      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectsList />
      </Suspense>
    </section>
  );
}



// =========================================================================
// Stack — dense chip wall
// =========================================================================

const slugMap: Record<string, string> = {
  JavaScript: "javascript",
  TypeScript: "typescript",
  HTML5: "html5",
  CSS3: "css",
  "React.js": "react",
  Redux: "redux",
  "Next.js": "nextdotjs",
  TanStack: "reactquery",
  "Material-UI": "mui",
  Tailwind: "tailwindcss",
  "Shadcn UI": "shadcnui",
  "Ant Design": "antdesign",
  Vite: "vite",
  Webpack: "webpack",
  Vitest: "vitest",
  Jest: "jest",
  RTL: "testinglibrary",
  ESLint: "eslint",
  "GitHub Actions": "githubactions",
  "GitLab CI": "gitlab",
  Vercel: "vercel",
  Netlify: "netlify",
  Cursor: "cursor",
  CodeRabbit: "coderabbit",
  Copilot: "githubcopilot",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "AG Grid": Table2,
  "AWS S3": Database,
  CloudFront: Cloud,
  "Route 53": RouteIcon,
  Lambda: Sigma,
  "Code Reviews": GitPullRequest,
  "Agile/Scrum": KanbanSquare,
  Mentorship: Users,
};

const stackGroups = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "HTML5", "CSS3"] },
  { title: "Frameworks", items: ["React.js", "Redux", "Next.js", "TanStack"] },
  {
    title: "UI & Tooling",
    items: [
      "Material-UI",
      "Ant Design",
      "Tailwind",
      "Shadcn UI",
      "AG Grid",
      "Vite",
      "Webpack",
    ],
  },
  { title: "Testing", items: ["Vitest", "Jest", "RTL", "ESLint"] },
  { title: "Cloud", items: ["AWS S3", "CloudFront", "Route 53", "Lambda"] },
  { title: "CI/CD", items: ["GitHub Actions", "GitLab CI", "Vercel", "Netlify"] },
  { title: "Practices", items: ["Code Reviews", "Agile/Scrum", "Mentorship"] },
  { title: "AI Tooling", items: ["Cursor", "CodeRabbit", "Copilot"] },
];

function StackChip({ name }: { name: string }) {
  const slug = slugMap[name];
  const Icon = iconMap[name];
  return (
    <span className="group inline-flex items-center gap-2 border border-white/10 px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:border-mint/40 hover:text-mint">
      {slug ? (
        <img
          src={`https://cdn.simpleicons.org/${slug}/a8ffd6`}
          alt=""
          width={14}
          height={14}
          loading="lazy"
          className="size-3.5 shrink-0 opacity-90"
        />
      ) : Icon ? (
        <Icon className="size-3.5 shrink-0 text-mint/90" />
      ) : (
        <span className="inline-block size-1.5 shrink-0 rounded-full bg-mint/60" />
      )}
      <span>{name}</span>
    </span>
  );
}

function StackSection() {
  const totalCount = stackGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section id="stack" className="mt-32 scroll-mt-24">
      <PageHeader
        eyebrow="04 — Tools"
        title={
          <>
            Stack<span className="text-mint">.</span>
          </>
        }
        description="The toolkit I reach for to ship fast, accessible, production-grade frontends."
        right={`${totalCount} tools`}
      />
      <div className="space-y-10">
        {stackGroups.map((g) => (
          <div
            key={g.title}
            className="grid gap-6 border-t border-white/10 pt-6 md:grid-cols-[9rem_1fr]"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-mint">
              {g.title}
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <StackChip key={i} name={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =========================================================================
// Writing — editorial list (Medium)
// =========================================================================

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC", // same date on the server and in every visitor's browser
  });
}

function WritingSkeleton() {
  return (
    <div className="space-y-px">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-28 animate-pulse border-t border-white/10 bg-surface/30" />
      ))}
    </div>
  );
}

function ArticleRow({ post }: { post: MediumPost }) {
  return (
    <a
      href={post.link}
      target="_blank"
      rel="noreferrer"
      className="group grid gap-4 border-t border-white/10 py-6 transition-colors hover:bg-white/[0.02] md:grid-cols-[8rem_1fr_auto] md:gap-8 md:py-8"
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-mint">
        {formatDate(post.pubDate)}
      </div>
      <div className="min-w-0">
        <h3 className="text-xl font-light leading-snug tracking-tight transition-colors group-hover:text-mint sm:text-2xl">
          {post.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {post.excerpt}
        </p>
        {post.categories.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.categories.slice(0, 3).map((c) => (
              <span
                key={c}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
              >
                #{c}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="self-start font-mono text-xs text-muted-foreground transition-colors group-hover:text-mint md:self-center">
        Read ↗
      </div>
    </a>
  );
}

function WritingList() {
  const { posts: initialData } = Route.useLoaderData();
  const { data: posts } = useSuspenseQuery({ ...mediumPostsQuery, initialData });

  if (!posts || posts.length === 0) {
    return (
      <div className="border border-dashed border-white/15 bg-surface/40 p-8 text-center text-sm text-muted-foreground">
        No posts yet. Head over to{" "}
        <a
          href={MEDIUM_URL}
          target="_blank"
          rel="noreferrer"
          className="text-mint hover:underline"
        >
          Medium
        </a>{" "}
        — new articles sync here automatically.
      </div>
    );
  }

  const visible = posts.slice(0, 4);
  const hasMore = posts.length > 4;

  return (
    <>
      <div className="border-b border-white/10">
        {visible.map((p) => (
          <ArticleRow key={p.link} post={p} />
        ))}
      </div>
      {hasMore && (
        <div className="mt-8 flex justify-center">
          <a
            href={MEDIUM_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 border border-mint/40 bg-mint/5 px-5 py-3 font-mono text-xs uppercase tracking-[0.22em] text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
          >
            Read all {posts.length} posts on Medium
            <span className="transition-transform group-hover:translate-x-0.5">↗</span>
          </a>
        </div>
      )}
    </>
  );
}

function WritingSection() {
  return (
    <section id="writing" className="mt-32 scroll-mt-24">
      <PageHeader
        eyebrow="05 — Writing"
        title={
          <>
            Notes &amp; essays<span className="text-mint">.</span>
          </>
        }
        description={
          <>
            Auto-synced from{" "}
            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noreferrer"
              className="text-mint hover:underline"
            >
              @sahilsamimsiddiqui
            </a>{" "}
            — new posts appear within minutes of publishing.
          </>
        }
        right={
          <a
            href={MEDIUM_URL}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-mint"
          >
            All posts ↗
          </a>
        }
      />
      <Suspense fallback={<WritingSkeleton />}>
        <WritingList />
      </Suspense>
    </section>
  );
}

// =========================================================================
// Hire Me — availability ribbon + editorial blocks
// =========================================================================

const HIRE_STATS: Array<{ value: string; label: string; blurb: string }> = [
  { value: "6+", label: "Years", blurb: "Production React & TypeScript end-to-end." },
  { value: "20+", label: "Clients", blurb: "Enterprise operators on the Elocity platform." },
  { value: "1M+", label: "Records", blurb: "Real-time telemetry without dropped frames." },
  { value: "3×", label: "Build speed", blurb: "Webpack → Vite + Turborepo monorepo." },
];

const HIRE_LOOKING_FOR: string[] = [
  "Senior / Staff / Lead Frontend roles",
  "Remote-first teams (IST or 4+ hour overlap)",
  "Product companies with real users — fintech, climate, dev tools, infra",
  "High-ownership IC track, or player-coach with a small team",
  "Architecture, design systems, performance, DX — not pixel-pushing tickets",
];

const HIRE_BRING: string[] = [
  "Frontend architecture: modular monoliths, monorepos, micro-frontends when warranted",
  "Design systems: tokens, headless primitives, accessibility, theming",
  "Real-time UI: WebSockets, SSE, optimistic updates, conflict resolution",
  "Performance: bundle budgets, Core Web Vitals, profiling, list virtualization",
  "DX: TypeScript ergonomics, CI/CD, preview envs, test pyramids that actually run",
  "Mentorship: PR reviews, RFCs, pairing — leveling the team, not just shipping",
];

const HIRE_STACK: string[] = [
  "React 19", "TypeScript", "Next.js", "TanStack (Router/Query/Start)", "Vite", "Tailwind v4",
  "shadcn/ui", "Radix", "Zustand", "Redux Toolkit", "React Hook Form", "Zod",
  "Node.js", "tRPC", "PostgreSQL", "Supabase", "AWS (Lambda, S3, CloudFront)",
  "Cloudflare Workers", "Playwright", "Vitest", "Storybook", "Figma",
];

const HIRE_FACTS: Array<{ label: string; value: string }> = [
  { label: "Location", value: "Bengaluru, India (IST)" },
  { label: "Work mode", value: "Remote (open to occasional travel)" },
  { label: "Notice period", value: "2 months" },
  { label: "Engagement", value: "Full-time · Contract-to-hire · Consulting" },
  { label: "Compensation", value: "Market for senior / staff IC — open to discuss" },
  { label: "Visa / Work auth", value: "Indian citizen — remote contractor or EOR" },
];

const ELOCITY_IMPACT: string[] = [
  "Architected operator dashboard handling 1M+ real-time telemetry events / day.",
  "Shipped white-label theming for 20+ operators from a single React codebase.",
  "Migrated webpack → Vite + Turborepo; CI builds 3× faster, dev HMR sub-second.",
  "Owned the design system: 80+ primitives, Storybook, a11y, dark mode.",
  "Mentored 4 engineers — RFCs, PR culture, on-call playbooks.",
  "Cut p75 LCP from 3.8s → 1.4s across the operator console.",
];

function HireMeSection() {
  return (
    <section id="contact" className="mt-32 scroll-mt-24">
      <PageHeader
        eyebrow="06 — Hire"
        title={
          <>
            Hire me<span className="text-mint">.</span>
          </>
        }
        description="6+ years architecting React & TypeScript at scale. Open to senior / staff roles, architecture consulting, and interesting freelance."
        right="Available — 2 mo notice"
      />

      {/* Availability ribbon */}
      <div className="relative mb-10 overflow-hidden border border-mint/30 bg-mint/[0.06]">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative flex flex-wrap items-center justify-between gap-4 px-6 py-5 font-mono text-[11px] uppercase tracking-[0.28em] text-mint sm:px-8">
          <span className="flex items-center gap-3">
            <span className="inline-block size-2 rounded-full bg-mint live-dot" />
            <span>Available — Senior / Staff Frontend</span>
          </span>
          <span className="hidden text-muted-foreground sm:inline">Remote (IST) · 2 month notice</span>
          <a
            href={`mailto:${EMAIL}?subject=Senior%20Frontend%20Role`}
            className="inline-flex items-center gap-2 border border-mint/50 bg-mint px-4 py-2 text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            Start a conversation →
          </a>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-white/10 py-8 md:grid-cols-4 md:divide-x md:divide-white/10">
        {HIRE_STATS.map((s) => (
          <div key={s.label} className="md:px-6 md:first:pl-0 md:last:pr-0">
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              {s.label}
            </div>
            <div className="mt-3 text-5xl font-light text-mint sm:text-6xl">{s.value}</div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{s.blurb}</p>
          </div>
        ))}
      </div>

      {/* Looking for / I bring */}
      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-mint">
            What I'm looking for
          </div>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed">
            {HIRE_LOOKING_FOR.map((item) => (
              <li
                key={item}
                className="flex gap-4 border-b border-white/5 pb-4 text-foreground/90"
              >
                <span className="font-mono text-[11px] text-mint/70">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-mint">
            What I bring
          </div>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed">
            {HIRE_BRING.map((item) => (
              <li
                key={item}
                className="flex gap-4 border-b border-white/5 pb-4 text-foreground/90"
              >
                <span className="font-mono text-[11px] text-mint/70">+</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Elocity impact — editorial spread */}
      <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-[10rem_1fr]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-mint">
            Case study
          </div>
          <div className="mt-3 font-mono text-xs text-foreground/90">2022 — Present</div>
          <div className="mt-1 font-mono text-[11px] text-muted-foreground">Elocity</div>
        </div>
        <div>
          <h3 className="text-2xl font-light tracking-tight sm:text-3xl">
            Lead Frontend · <span className="text-mint">EV charging platform</span>
          </h3>
          <ul className="mt-6 grid gap-3 text-sm leading-relaxed text-foreground/90 sm:grid-cols-2">
            {ELOCITY_IMPACT.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stack wall */}
      <div className="mt-16 grid gap-6 border-t border-white/10 pt-10 md:grid-cols-[10rem_1fr]">
        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-mint">
          Stack I reach for
        </div>
        <div className="flex flex-wrap gap-2">
          {HIRE_STACK.map((t) => (
            <span
              key={t}
              className="border border-white/10 px-3 py-1 text-xs text-foreground/90 transition-colors hover:border-mint/40 hover:text-mint"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Recruiter facts */}
      <div className="mt-16 border-t border-white/10 pt-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-mint">
          Quick facts for recruiters
        </div>
        <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIRE_FACTS.map((f) => (
            <div
              key={f.label}
              className="border-b border-white/10 pb-4"
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                {f.label}
              </dt>
              <dd className="mt-2 text-sm text-foreground/90">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Final CTA spread */}
      <div className="mt-16 grid gap-6 border-y border-white/10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-mint">
            End of issue
          </div>
          <h3 className="mt-4 text-balance text-4xl font-light tracking-tight sm:text-5xl">
            Have a role that fits? Send a short brief —{" "}
            <span className="text-mint">I reply within 48 hours.</span>
          </h3>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <a
            href={`mailto:${EMAIL}?subject=Senior%20Frontend%20Role`}
            className="inline-flex items-center gap-2 bg-mint px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            {EMAIL} →
          </a>
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 text-sm transition-colors hover:border-mint/40 hover:text-mint"
          >
            {PHONE}
          </a>
        </div>
      </div>

      {/* Social rail */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
        <span>Elsewhere</span>
        <div className="flex flex-wrap gap-6">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            onClick={openTopLevel(GITHUB_URL)}
            className="transition-colors hover:text-mint"
          >
            GitHub ↗
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            onClick={openTopLevel(LINKEDIN_URL)}
            className="transition-colors hover:text-mint"
          >
            LinkedIn ↗
          </a>
          <a
            href={MEDIUM_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-mint"
          >
            Medium ↗
          </a>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// Page
// =========================================================================

function Home() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <ProjectsSection />
      <StackSection />
      <WritingSection />
      <HireMeSection />
    </>
  );
}
