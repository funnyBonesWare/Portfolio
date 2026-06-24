import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";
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
import resumeAsset from "@/assets/resume.pdf.asset.json";
import portraitAsset from "@/assets/sahil-portrait.jpeg.asset.json";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { featuredProjects } from "@/data/projects";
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
  queryFn: () => getMediumPosts(),
  staleTime: 1000 * 60 * 10,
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
  loader: ({ context }) => {
    // Non-blocking — Medium RSS streams into the writing section's Suspense.
    void context.queryClient.prefetchQuery(mediumPostsQuery);
  },
  component: Home,
});

// ---------- Hero ----------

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
    <div className="md:col-span-3 group relative rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/40 hover:shadow-[0_24px_60px_-30px_oklch(0.82_0.18_165/0.45)]">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="text-6xl font-semibold text-mint">{value}</span>
        {suffix && <span className="text-3xl font-semibold text-mint">{suffix}</span>}
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{blurb}</p>
    </div>
  );
}

function HeroSection() {
  return (
    <section id="top" className="relative scroll-mt-24">
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/5 px-3 py-1 font-mono text-xs text-mint">
            <span className="inline-block size-1.5 rounded-full bg-mint live-dot" />
            Open to Senior / Staff roles · Remote
          </p>
          <h1 className="text-balance text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            Senior frontend engineer shipping{" "}
            <span className="text-mint-gradient italic pb-2 inline-block">
              high-velocity Software.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
            I'm Sahil — 6+ years architecting React &amp; TypeScript apps, working{" "}
            <span className="text-foreground">remotely from Bengaluru</span>. Currently
            leading the frontend at Elocity for a real-time EV charging platform used by{" "}
            <span className="text-foreground">20+ global operators</span> including Total
            Energy, Adani, and Toronto Hydro.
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
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-mint/40 bg-mint/10 px-5 py-3 text-sm font-medium text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
            >
              Hire me →
            </a>
          </div>
        </div>

        {/* Animated hero column + Portrait */}
        <div className="relative h-[420px] w-full sm:h-[500px] lg:h-[560px] overflow-hidden rounded-3xl">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-mint/10 via-transparent to-transparent" />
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
          <div className="pointer-events-none absolute left-2 top-6 rounded-lg border border-border bg-surface/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-md">
            react · js · ts
          </div>
          <div className="pointer-events-none absolute bottom-4 right-2 rounded-lg border border-mint/30 bg-mint/5 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mint backdrop-blur-md">
            remote · bengaluru
          </div>
        </div>
      </div>

      {/* Metric Bento */}
      <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-12">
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
      </div>
    </section>
  );
}

// ---------- Work ----------

function WorkSection() {
  return (
    <section id="work" className="mt-24 scroll-mt-24">
      <PageHeader
        eyebrow="02 · work"
        title="Experience"
        description="Senior frontend roles shipping production React across enterprise EV, energy, and Fortune 500 platforms."
      />
      <div className="space-y-4">
        <article className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-mint/30 sm:p-8">
          <div className="grid gap-6 md:grid-cols-[180px_1fr]">
            <div>
              <div className="font-mono text-xs text-mint">2022 — Present</div>
              <div className="mt-2 text-sm text-muted-foreground">Bangalore</div>
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h2 className="text-xl font-medium">Senior Frontend Developer</h2>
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
                  <span className="text-foreground">30+ reusable components</span> with
                  Material-UI, AG Grid, and Chart.js — real-time analytics across 1M+ records.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                  Boosted build performance 3× and cut bundle size by 10MB through code
                  splitting and profiling.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                  Mentored a team of 2, drove 25% faster delivery and cut production bugs by
                  50%.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                  Adopted AI-assisted tooling (Cursor, CodeRabbit) — 30% less debugging time,
                  40% faster delivery.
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
                <h2 className="text-xl font-medium">Project Engineer</h2>
                <span className="text-muted-foreground">at</span>
                <span className="font-medium text-mint">Wipro</span>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                  Migrated a <span className="text-foreground">Fortune 500</span> client's
                  legacy .NET stack to React — 30% perf gain, 20% fewer bugs.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                  Reduced page load from 3.5s to 2.8s (20% improvement).
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                  Integrated REST APIs into React UI — resolved 100+ production issues,
                  dropped user-reported errors by 40%.
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

// ---------- Projects ----------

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
          <h2 className="mt-2 text-xl font-medium tracking-tight">{name}</h2>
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

function ProjectsSection() {
  return (
    <section id="projects" className="mt-24 scroll-mt-24">
      <PageHeader
        eyebrow="03 · build"
        title="Projects"
        description={
          <>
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
            .
          </>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {featuredProjects.map((p) => (
          <ProjectCard key={p.name} {...p} />
        ))}
      </div>
    </section>
  );
}

// ---------- Stack ----------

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

function StackSection() {
  return (
    <section id="stack" className="mt-24 scroll-mt-24">
      <PageHeader
        eyebrow="04 · tools"
        title="Stack"
        description="The toolkit I reach for to ship fast, accessible, production-grade frontends."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stackGroups.map((g) => (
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
        ))}
      </div>
    </section>
  );
}

// ---------- Writing (Medium) ----------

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
        <h2 className="mt-3 text-lg font-medium leading-snug tracking-tight line-clamp-2">
          {post.title}
        </h2>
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

function WritingSection() {
  return (
    <section id="writing" className="mt-24 scroll-mt-24">
      <PageHeader
        eyebrow="05 · writing"
        title="Writing"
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
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-mint"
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

// ---------- Hire Me ----------

const HIRE_STATS: Array<{ value: string; label: string; blurb: string }> = [
  { value: "6+", label: "Years", blurb: "Building production React & TypeScript apps end-to-end." },
  { value: "20+", label: "Clients", blurb: "Enterprise operators on Elocity — Total Energies, Adani, Toronto Hydro." },
  { value: "1M+", label: "Records", blurb: "Real-time dashboards streaming telemetry without dropped frames." },
  { value: "3×", label: "Build speed", blurb: "Migrated legacy webpack to Vite + Turborepo monorepo." },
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
  { label: "Compensation", value: "Market for senior / staff IC · open to discuss" },
  { label: "Visa / Work auth", value: "Indian citizen — remote contractor or EOR" },
];

function HireMeSection() {
  return (
    <section id="contact" className="mt-24 scroll-mt-24">
      <PageHeader eyebrow="06 · hire me" title="Hire me" />

      {/* Headline card */}
      <div className="relative overflow-hidden rounded-3xl border border-mint/30 bg-surface p-8 sm:p-14">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute -right-20 -top-20 size-64 rounded-full bg-mint/20 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
            <span className="size-1.5 rounded-full bg-mint animate-pulse" />
            Available · Senior / Staff Frontend · Remote (IST)
          </div>

          <h2 className="mt-5 max-w-3xl text-balance text-4xl font-medium tracking-tight sm:text-5xl">
            Looking for a senior frontend who{" "}
            <span className="text-mint-gradient italic">ships?</span>
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            6+ years architecting React &amp; TypeScript at scale. I lead the frontend at
            Elocity for a real-time EV charging platform used by 20+ global operators including
            Total Energies, Adani, and Toronto Hydro. Open to senior / staff roles, architecture
            consulting, and interesting freelance.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}?subject=Senior%20Frontend%20Role`}
              className="inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              {EMAIL} →
            </a>
            <a
              href={resumeAsset.url}
              download="Sahil_Siddiqui_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-mint/40 bg-mint/10 px-5 py-3 text-sm font-medium text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
            >
              Download Resume ↓
            </a>
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-5 py-3 text-sm font-medium transition-colors hover:border-mint/40"
            >
              {PHONE}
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

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HIRE_STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-mint/40"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {s.label}
            </div>
            <div className="mt-3 text-4xl font-semibold text-mint">{s.value}</div>
            <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
          </div>
        ))}
      </div>

      {/* Looking for / Bring */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
            What I'm looking for
          </div>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {HIRE_LOOKING_FOR.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
            What I bring
          </div>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {HIRE_BRING.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent impact */}
      <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
              Recent impact · Elocity
            </div>
            <h3 className="mt-2 text-2xl font-medium tracking-tight">
              Lead Frontend Engineer · EV charging platform
            </h3>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            2022 — Present
          </span>
        </div>
        <ul className="mt-5 grid gap-3 text-sm text-foreground/90 sm:grid-cols-2">
          <li className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
            Architected operator dashboard handling 1M+ real-time telemetry events / day.
          </li>
          <li className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
            Shipped white-label theming for 20+ operators from a single React codebase.
          </li>
          <li className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
            Migrated webpack → Vite + Turborepo; CI builds 3× faster, dev HMR sub-second.
          </li>
          <li className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
            Owned the design system: 80+ primitives, Storybook, a11y, dark mode.
          </li>
          <li className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
            Mentored 4 engineers — RFCs, PR culture, on-call playbooks.
          </li>
          <li className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
            Cut p75 LCP from 3.8s → 1.4s across the operator console.
          </li>
        </ul>
      </div>

      {/* Stack */}
      <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
          Stack I reach for
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {HIRE_STACK.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-foreground/90 transition-colors hover:border-mint/40 hover:text-mint"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Quick facts */}
      <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
          Quick facts for recruiters
        </div>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HIRE_FACTS.map((f) => (
            <div key={f.label} className="rounded-xl border border-border bg-surface-2 p-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {f.label}
              </dt>
              <dd className="mt-2 text-sm text-foreground/90">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Final CTA */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-mint/30 bg-mint/5 p-6 sm:p-8">
        <div>
          <h3 className="text-xl font-medium tracking-tight">
            Have a role that fits?
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Send a short brief — role, team, stack, comp band. I reply within 48 hours.
          </p>
        </div>
        <a
          href={`mailto:${EMAIL}?subject=Senior%20Frontend%20Role`}
          className="inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
        >
          Start the conversation →
        </a>
      </div>
    </section>
  );
}

// ---------- Page ----------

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
