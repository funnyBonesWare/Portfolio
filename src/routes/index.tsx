import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import { Cloud, Database, GitPullRequest, KanbanSquare, Route as RouteIcon, Sigma, Users, Table2 } from "lucide-react";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import portraitAsset from "@/assets/sahil-portrait.jpeg.asset.json";
import { featuredProjects } from "@/data/projects";
import { getMediumPosts, type MediumPost } from "@/lib/medium.functions";

const GITHUB_URL = "https://github.com/funnyBonesWare";
const LINKEDIN_URL = "https://www.linkedin.com/in/sahil-siddiqui-8416b8195/";
const MEDIUM_URL = "https://medium.com/@sahilsamimsiddiqui";

const mediumPostsQuery = queryOptions({
  queryKey: ["medium-posts"],
  queryFn: () => getMediumPosts(),
  staleTime: 1000 * 60 * 10, // 10 minutes
  gcTime: 1000 * 60 * 60,
});

function openTopLevel(url: string) {
  return (event: React.MouseEvent<HTMLAnchorElement>) => {
    const topWindow = typeof window === "undefined" ? null : window.top;
    if (!topWindow || topWindow === window.self) return;

    event.preventDefault();

    try {
      topWindow.location.href = url;
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };
}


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
  loader: ({ context }) => context.queryClient.ensureQueryData(mediumPostsQuery),
  component: Portfolio,
  errorComponent: ({ error }) => (
    <div className="p-6 font-mono text-sm text-destructive">{error.message}</div>
  ),
});

function Tile({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group relative rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/40 hover:shadow-[0_24px_60px_-30px_oklch(0.82_0.18_165/0.45)] ${className}`}
    >
      {children}
    </div>
  );
}

function MetricTile({
  label,
  value,
  suffix,
  unit,
  blurb,
}: {
  label: string;
  value: string;
  suffix?: string;
  unit?: string;
  blurb: string;
}) {
  return (
    <Tile className="md:col-span-3">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="text-6xl font-semibold text-mint">{value}</span>
        {suffix && <span className="text-3xl font-semibold text-mint">{suffix}</span>}
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{blurb}</p>
    </Tile>
  );
}

function ProjectCard({
  name,
  url,
  language,
  description,
}: (typeof featuredProjects)[number]) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group relative flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/40 hover:shadow-[0_24px_60px_-30px_oklch(0.82_0.18_165/0.45)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
            {language}
          </div>
          <h3 className="mt-2 text-xl font-medium tracking-tight">{name}</h3>
        </div>
        <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-mint">
          ↗
        </span>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{description}</p>
      <div className="mt-6 font-mono text-[11px] text-muted-foreground/70">
        github.com/funnyBonesWare/{name.toLowerCase().replace(/\s/g, "")}
      </div>
    </a>
  );
}

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function WritingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-48 animate-pulse rounded-2xl border border-border bg-surface/60"
        />
      ))}
    </div>
  );
}

function ArticleCard({ post }: { post: MediumPost }) {
  return (
    <a
      href={post.link}
      target="_blank"
      rel="noreferrer"
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/40 hover:shadow-[0_24px_60px_-30px_oklch(0.82_0.18_165/0.45)]"
    >
      {post.thumbnail && (
        <div className="aspect-[16/9] w-full overflow-hidden bg-surface-2">
          <img
            src={post.thumbnail}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
          <span>{formatDate(post.pubDate)}</span>
          <span className="text-muted-foreground transition-colors group-hover:text-mint">↗</span>
        </div>
        <h3 className="mt-3 text-lg font-medium leading-snug tracking-tight line-clamp-2">
          {post.title}
        </h3>
        <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
        {post.categories.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.categories.slice(0, 3).map((c) => (
              <span
                key={c}
                className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}

function WritingList() {
  const { data: posts } = useSuspenseQuery(mediumPostsQuery);

  if (!posts || posts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface/40 p-8 text-center text-sm text-muted-foreground">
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

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <ArticleCard key={p.link} post={p} />
      ))}
    </div>
  );
}


function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-mint/30 selection:text-mint-glow">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 sm:flex sm:justify-between">
          <div className="flex min-w-0 items-center gap-2 font-mono text-sm">
            <span className="inline-block size-2 rounded-full bg-mint live-dot" />
            <span className="truncate font-medium tracking-tight">
              Sahil Siddiqui
            </span>
          </div>
          <nav className="hidden gap-6 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground sm:flex sm:items-center">
            <a href="#work" className="transition-colors hover:text-mint">Work</a>
            <a href="#projects" className="transition-colors hover:text-mint">Projects</a>
            <a href="#stack" className="transition-colors hover:text-mint">Stack</a>
            <a href="#writing" className="transition-colors hover:text-mint">Writing</a>
            <a href="#contact" className="transition-colors hover:text-mint">Contact</a>
            <a
              href={resumeAsset.url}
              download="Sahil_Siddiqui_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-mint/40 bg-mint/5 px-3 py-1.5 text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
            >
              Resume ↓
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
        {/* Hero with 3D scene */}
        <section className="relative">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative z-10">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/5 px-3 py-1 font-mono text-xs text-mint">
                <span className="inline-block size-1.5 rounded-full bg-mint live-dot" />
                Open to Senior / Staff roles · Remote
              </p>
              <h1 className="text-balance text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
                Senior frontend engineer shipping{" "}
                <span className="text-mint-gradient italic pb-2 inline-block">high-velocity Software.</span>
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
                I'm Sahil — 6+ years architecting React &amp; TypeScript apps, working{" "}
                <span className="text-foreground">remotely from Bengaluru</span>. Currently
                leading the frontend at Elocity for a real-time EV charging platform used by{" "}
                <span className="text-foreground">20+ global operators</span>{" "}
                including Total Energy, Adani, and Toronto Hydro.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={resumeAsset.url}
                  download="Sahil_Siddiqui_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  Download Resume ↓
                </a>
                <a
                  href="mailto:sahilsiddiquihere@gmail.com"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-mint/40"
                >
                  Let's talk →
                </a>
              </div>
            </div>

            {/* Animated hero column + Portrait */}
            <div className="relative h-[420px] w-full sm:h-[500px] lg:h-[560px] overflow-hidden rounded-3xl">
              <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-mint/10 via-transparent to-transparent" />

              {/* Ambient glow + orbiting rings (pure CSS, GPU only) */}
              <div className="pointer-events-none absolute inset-0">
                <div className="hero-glow-blob size-[340px] sm:size-[420px] lg:size-[500px]" />
                <div className="hero-orbit-ring size-[300px] sm:size-[380px] lg:size-[460px]">
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 size-2 rounded-full bg-mint shadow-[0_0_12px_var(--mint)]" />
                </div>
                <div className="hero-orbit-ring-2 size-[420px] sm:size-[520px] lg:size-[620px]">
                  <span className="absolute top-1/2 -right-1 -translate-y-1/2 size-1.5 rounded-full bg-mint-glow shadow-[0_0_10px_var(--mint-glow)]" />
                  <span className="absolute -bottom-1 left-[30%] size-1.5 rounded-full bg-mint/80" />
                </div>
                <div className="hero-scan-line opacity-40" />
              </div>

              {/* Portrait — floating glass frame */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="hero-float relative [transform:perspective(1200px)_rotateY(-8deg)_rotateX(4deg)] transition-transform duration-500 hover:[transform:perspective(1200px)_rotateY(-4deg)_rotateX(2deg)]">
                  <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-mint/40 via-transparent to-mint-glow/30 blur-2xl" />
                  <div className="relative overflow-hidden rounded-[1.75rem] border border-mint/30 bg-surface/40 p-1.5 shadow-[0_40px_100px_-30px_oklch(0.82_0.18_165/0.55)] backdrop-blur-xl">
                    <img
                      src={portraitAsset.url}
                      alt="Sahil Siddiqui — Senior Frontend Developer"
                      width={320}
                      height={400}
                      className="h-[300px] w-[240px] rounded-[1.5rem] object-cover sm:h-[360px] sm:w-[280px] lg:h-[420px] lg:w-[320px]"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>

              {/* Floating chip annotations */}
              <div className="pointer-events-none absolute left-2 top-6 rounded-lg border border-border bg-surface/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-md">
                react · js · ts
              </div>
              <div className="pointer-events-none absolute bottom-4 right-2 rounded-lg border border-mint/30 bg-mint/5 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mint backdrop-blur-md">
                remote · bengaluru
              </div>
            </div>
          </div>
        </section>

        {/* Metric Bento */}
        <section className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-12">
          <MetricTile
            label="Experience"
            value="6"
            suffix="+"
            unit="years"
            blurb="Shipping React in production since 2019."
          />
          <MetricTile
            label="Enterprise clients"
            value="20"
            suffix="+"
            blurb="Total Energy, Alfanar, Adani, Toronto Hydro — and more on the EV admin platform."
          />
          <MetricTile
            label="Real-time scale"
            value="1M"
            suffix="+"
            unit="records"
            blurb="Live analytics dashboards built with AG Grid, Chart.js & virtualized rendering."
          />
          <MetricTile
            label="Component system"
            value="30"
            suffix="+"
            unit="components"
            blurb="Reusable UI architecture in Material-UI, R-Suite and TypeScript."
          />
        </section>

        {/* Work Experience */}
        <section id="work" className="mt-24">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Experience
            </h2>
            <span className="font-mono text-xs text-muted-foreground">02 / work</span>
          </div>

          <div className="space-y-4">
            <article className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-mint/30 sm:p-8">
              <div className="grid gap-6 md:grid-cols-[180px_1fr]">
                <div>
                  <div className="font-mono text-xs text-mint">2022 — Present</div>
                  <div className="mt-2 text-sm text-muted-foreground">Bangalore</div>
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="text-xl font-medium">Senior Frontend Developer</h3>
                    <span className="text-muted-foreground">at</span>
                    <span className="font-medium text-mint">Elocity Technologies</span>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Spearheaded the EV Admin Dashboard adopted by{" "}
                      <span className="text-foreground">20+ Charge Point Operators</span>{" "}
                      (Total Energy, Alfanar, Adani, Toronto Hydro).
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Architected{" "}
                      <span className="text-foreground">30+ reusable components</span>{" "}
                      with Material-UI, AG Grid, and Chart.js — real-time analytics
                      across 1M+ records.
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Boosted build performance 3× and cut bundle size by 10MB through
                      code splitting and profiling.
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Mentored a team of 2, drove 25% faster delivery and cut
                      production bugs by 50%.
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Adopted AI-assisted tooling (Cursor, CodeRabbit) — 30% less
                      debugging time, 40% faster delivery.
                    </li>
                  </ul>
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-mint/30 sm:p-8">
              <div className="grid gap-6 md:grid-cols-[180px_1fr]">
                <div>
                  <div className="font-mono text-xs text-mint">2019 — 2022</div>
                  <div className="mt-2 text-sm text-muted-foreground">Bangalore</div>
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="text-xl font-medium">Project Engineer</h3>
                    <span className="text-muted-foreground">at</span>
                    <span className="font-medium text-mint">Wipro</span>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Migrated a{" "}
                      <span className="text-foreground">Fortune 500</span> client's
                      legacy .NET stack to React — 30% perf gain, 20% fewer bugs.
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Reduced page load from 3.5s to 2.8s (20% improvement).
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Integrated REST APIs into React UI — resolved 100+ production
                      issues, dropped user-reported errors by 40%.
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Projects from GitHub */}
        <section id="projects" className="mt-24">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                Projects
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Selected repos from{" "}
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={openTopLevel(GITHUB_URL)}
                  className="text-mint hover:underline"
                >
                  github.com/funnyBonesWare
                </a>
              </p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">03 / build</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {featuredProjects.map((p) => (
              <ProjectCard key={p.name} {...p} />
            ))}
          </div>

        </section>

        {/* Stack */}
        <section id="stack" className="mt-24">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Stack</h2>
            <span className="font-mono text-xs text-muted-foreground">04 / tools</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {(() => {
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
              const groups = [
                { title: "Languages", items: ["JavaScript", "TypeScript", "HTML5", "CSS3"] },
                { title: "Frameworks", items: ["React.js", "Redux", "Next.js", "TanStack"] },
                { title: "UI & Tooling", items: ["Material-UI", "Ant Design", "Tailwind", "Shadcn UI", "AG Grid", "Vite", "Webpack"] },
                { title: "Testing", items: ["Vitest", "Jest", "RTL", "ESLint"] },
                { title: "Cloud", items: ["AWS S3", "CloudFront", "Route 53", "Lambda"] },
                { title: "CI/CD", items: ["GitHub Actions", "GitLab CI", "Vercel", "Netlify"] },
                { title: "Practices", items: ["Code Reviews", "Agile/Scrum", "Mentorship"] },
                { title: "AI Tooling", items: ["Cursor", "CodeRabbit", "Copilot"] },
              ];
              return groups.map((g) => (
                <div
                  key={g.title}
                  className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-mint/30"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                    {g.title}
                  </div>
                  <ul className="mt-3 space-y-2 text-sm">
                    {g.items.map((i) => {
                      const slug = slugMap[i];
                      const Icon = iconMap[i] ?? Cloud;
                      return (
                        <li key={i} className="flex items-center gap-2.5">
                          {slug ? (
                            <img
                              src={`https://cdn.simpleicons.org/${slug}/a8ffd6`}
                              alt=""
                              width={14}
                              height={14}
                              loading="lazy"
                              className="size-3.5 shrink-0 opacity-90"
                            />
                          ) : iconMap[i] ? (
                            <Icon className="size-3.5 shrink-0 text-mint/90" />
                          ) : (
                            <span className="inline-block size-1.5 shrink-0 rounded-full bg-mint/60" />
                          )}
                          <span>{i}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ));
            })()}
          </div>

        </section>

        {/* Writing — auto-synced from Medium RSS */}
        <section id="writing" className="mt-24">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                03 · writing
              </div>
              <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                Latest from Medium
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Auto-synced from{" "}
                <a
                  href={MEDIUM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-mint hover:underline"
                >
                  @sahilsamimsiddiqui
                </a>{" "}
                — new posts appear here within minutes of publishing.
              </p>
            </div>
            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-mint sm:inline-flex"
            >
              All posts ↗
            </a>
          </div>
          <Suspense fallback={<WritingSkeleton />}>
            <WritingList />
          </Suspense>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-24">
          <div className="relative overflow-hidden rounded-3xl border border-mint/30 bg-surface p-8 sm:p-14">
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="absolute -right-20 -top-20 size-64 rounded-full bg-mint/20 blur-3xl" />
            <div className="relative">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                05 / contact
              </div>
              <h2 className="mt-4 max-w-2xl text-balance text-4xl font-medium tracking-tight sm:text-5xl">
                Have a hard frontend problem?{" "}
                <span className="text-mint-gradient italic">Let's solve it.</span>
              </h2>
              <p className="mt-5 max-w-xl text-muted-foreground">
                Currently open to senior / staff frontend roles, architecture
                consulting, and interesting freelance.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:sahilsiddiquihere@gmail.com"
                  className="inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  sahilsiddiquihere@gmail.com →
                </a>
                <a
                  href={resumeAsset.url}
                  download="Sahil_Siddiqui_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-mint/40 bg-mint/10 px-5 py-3 text-sm font-medium text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
                >
                  Download Resume ↓
                </a>
                <a
                  href="tel:+919561706100"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-5 py-3 text-sm font-medium transition-colors hover:border-mint/40"
                >
                  +91 95617 06100
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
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
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Sahil Siddiqui · Bengaluru</div>
          <div className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-mint live-dot" />
            <span>system operational</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
