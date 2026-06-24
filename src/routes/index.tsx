import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sahil Siddiqui — Senior Frontend Developer" },
      {
        name: "description",
        content:
          "Senior Frontend Developer & JavaScript Architect (6+ years). React, TypeScript, AWS. Delivering scalable, high-performance web applications from Bengaluru.",
      },
      { property: "og:title", content: "Sahil Siddiqui — Senior Frontend Developer" },
      {
        property: "og:description",
        content:
          "6+ years architecting React/TypeScript apps. 3x build speed, 10MB bundle reduction, 20+ enterprise clients.",
      },
    ],
  }),
  component: Portfolio,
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
      className={`relative rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-mint/40 ${className}`}
    >
      {children}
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
              sahil_siddiqui
              <span className="text-muted-foreground">.dev</span>
            </span>
          </div>
          <nav className="hidden gap-6 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground sm:flex">
            <a href="#work" className="transition-colors hover:text-mint">Work</a>
            <a href="#projects" className="transition-colors hover:text-mint">Projects</a>
            <a href="#stack" className="transition-colors hover:text-mint">Stack</a>
            <a href="#contact" className="transition-colors hover:text-mint">Contact</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
        {/* Hero */}
        <section className="mb-6">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/5 px-3 py-1 font-mono text-xs text-mint">
            <span className="inline-block size-1.5 rounded-full bg-mint live-dot" />
            Open to Senior / Staff roles
          </p>
          <h1 className="max-w-4xl text-balance text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            Senior frontend engineer shipping{" "}
            <span className="text-mint-gradient italic">high-velocity</span> systems
            from Bengaluru.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            I'm Sahil — 6+ years architecting React &amp; TypeScript apps. I led the
            frontend for a real-time EV charging platform now used by{" "}
            <span className="text-foreground">20+ global operators</span> including
            Total Energy, Adani, and Toronto Hydro.
          </p>
        </section>

        {/* Bento Grid */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-6 md:grid-rows-[auto_auto_auto]">
          {/* Metric tiles */}
          <Tile className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Build pipeline
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-6xl font-semibold text-mint">3×</span>
              <span className="text-sm text-muted-foreground">faster</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Code splitting, lazy loading, profiler-guided optimization. Build time
              cut to <span className="text-foreground">1 minute</span>.
            </p>
          </Tile>

          <Tile className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Bundle weight
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-6xl font-semibold text-mint">−10<span className="text-3xl">MB</span></span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Surgical dependency audit and tree-shaking across 30+ shared
              components.
            </p>
          </Tile>

          <Tile className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Production bugs
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-6xl font-semibold text-mint">−50%</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Testing culture with React Testing Library &amp; Vitest. Release cycles
              30% faster.
            </p>
          </Tile>

          {/* About */}
          <Tile className="md:col-span-4 md:row-span-2">
            <div className="flex h-full flex-col">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                // about
              </div>
              <h2 className="mt-4 text-2xl font-medium tracking-tight sm:text-3xl">
                JavaScript architect with a bias toward{" "}
                <span className="text-mint">measurable outcomes</span>.
              </h2>
              <p className="mt-5 text-pretty text-muted-foreground">
                I specialize in React, TypeScript, and modern JS — building
                component systems that scale, profiling React trees that don't, and
                shipping production-ready dashboards that handle{" "}
                <span className="text-foreground">1M+ records</span> in real time.
              </p>
              <p className="mt-4 text-pretty text-muted-foreground">
                I've led small teams (25% faster delivery), championed AI-assisted
                workflows (Cursor, CodeRabbit) that cut debugging time by 30%, and
                migrated a Fortune 500 legacy .NET app to React — improving
                performance by 30% and reducing bug rates by 20%.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a
                  href="mailto:sahilsiddiquihere@gmail.com"
                  className="inline-flex items-center gap-2 rounded-lg bg-mint px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  Let's talk →
                </a>
                <a
                  href="https://github.com/funnyBonesWare"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm font-medium transition-colors hover:border-mint/40"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </Tile>

          {/* Location card */}
          <Tile className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Location
            </div>
            <div className="mt-4 text-2xl font-medium">Bengaluru</div>
            <div className="text-sm text-muted-foreground">India · IST (UTC+5:30)</div>
            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-block size-1.5 rounded-full bg-mint live-dot" />
              <span>Available for remote</span>
            </div>
          </Tile>

          {/* Years */}
          <Tile className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Experience
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-6xl font-semibold text-mint">6<span className="text-3xl">+</span></span>
              <span className="text-sm text-muted-foreground">years</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Shipping React in production since 2019.
            </p>
          </Tile>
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
            <article className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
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
                      Spearheaded the EV Admin Dashboard now adopted by{" "}
                      <span className="text-foreground">20+ Charge Point Operators</span>{" "}
                      (Total Energy, Alfanar, Adani, Toronto Hydro).
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Architected{" "}
                      <span className="text-foreground">30+ reusable components</span>{" "}
                      with Material-UI, AG Grid, and Chart.js — powering real-time
                      analytics over 1M+ records.
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-mint" />
                      Mentored a team of 2, driving 25% faster feature delivery and
                      cutting production bugs by 50%.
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

            <article className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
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

        {/* Featured Project */}
        <section id="projects" className="mt-24">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Featured project
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              03 / build
            </span>
          </div>

          <article className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="relative h-56 grid-bg border-b border-border">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-mint/20" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                    Personal · 2025
                  </div>
                  <h3 className="mt-2 text-3xl font-medium tracking-tight">Pixxel</h3>
                  <p className="text-sm text-muted-foreground">
                    AI-powered photo editor
                  </p>
                </div>
                <div className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:block">
                  Next.js 15 · React 19 · Convex · Fabric.js
                </div>
              </div>
            </div>

            <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-2">
              <div>
                <h4 className="font-medium">Full-stack SSR platform</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Next.js 15 + React 19 with dynamic routing, dark mode, parallax
                  scroll, and Shadcn UI styling.
                </p>
              </div>
              <div>
                <h4 className="font-medium">Auth & data architecture</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Clerk authentication, Convex backend with custom hooks, protected
                  routes, and robust schemas for sessions, projects, and plans.
                </p>
              </div>
              <div>
                <h4 className="font-medium">Fabric.js canvas editor</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Topbar/sidebar UI, undo/redo, auto-save, and core tools — Adjust,
                  Resize, Crop, Text, Reset — all tied to project APIs.
                </p>
              </div>
              <div>
                <h4 className="font-medium">AI image tools</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Background remove/change, generation, retouch, upscale, and image
                  extender. Imagekit CDN for on-the-fly delivery.
                </p>
              </div>
            </div>
          </article>
        </section>

        {/* Stack */}
        <section id="stack" className="mt-24">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Stack
            </h2>
            <span className="font-mono text-xs text-muted-foreground">04 / tools</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Languages",
                items: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
              },
              {
                title: "Frameworks",
                items: ["React.js", "Redux", "Next.js", "TanStack"],
              },
              {
                title: "UI & Tooling",
                items: ["Material-UI", "Tailwind", "Shadcn UI", "AG Grid", "Vite", "Webpack"],
              },
              {
                title: "Testing",
                items: ["Vitest", "Jest", "RTL", "ESLint"],
              },
              {
                title: "Cloud",
                items: ["AWS S3", "CloudFront", "Route 53", "Lambda"],
              },
              {
                title: "CI/CD",
                items: ["GitHub Actions", "GitLab CI", "Vercel", "Netlify"],
              },
              {
                title: "Practices",
                items: ["Code Reviews", "Agile/Scrum", "Mentorship"],
              },
              {
                title: "AI Tooling",
                items: ["Cursor", "CodeRabbit", "Copilot"],
              },
            ].map((g) => (
              <div
                key={g.title}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                  {g.title}
                </div>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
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
                  href="tel:+919561706100"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-5 py-3 text-sm font-medium transition-colors hover:border-mint/40"
                >
                  +91 95617 06100
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <a
                  href="https://github.com/funnyBonesWare"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-mint"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/sahil-siddiqui-8416b8195"
                  target="_blank"
                  rel="noreferrer"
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
