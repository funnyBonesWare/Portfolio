import { createFileRoute, Link } from "@tanstack/react-router";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import portraitAsset from "@/assets/sahil-portrait.jpeg.asset.json";
import { EMAIL } from "@/lib/portfolio-constants";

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
  component: Home,
});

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

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative">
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
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-mint/40"
              >
                Let's talk →
              </Link>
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

      {/* Quick links to inner pages */}
      <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { to: "/work", label: "Experience", blurb: "6+ years across Elocity & Wipro." },
          { to: "/projects", label: "Projects", blurb: "Selected open-source work." },
          { to: "/stack", label: "Stack", blurb: "Languages, tooling, cloud." },
          { to: "/writing", label: "Writing", blurb: "Latest posts from Medium." },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-mint/40"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium tracking-tight">{item.label}</span>
              <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-mint">
                →
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{item.blurb}</p>
          </Link>
        ))}
      </section>

      {/* Contact CTA */}
      <section className="mt-16 rounded-2xl border border-mint/30 bg-mint/5 p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-medium tracking-tight">
              Have a hard frontend problem?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Currently open to senior / staff roles & architecture consulting.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg bg-mint px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Email me →
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-mint/40 px-4 py-2.5 text-sm font-medium text-mint hover:bg-mint hover:text-primary-foreground"
            >
              Contact page
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
