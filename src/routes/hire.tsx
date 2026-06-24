import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import { PageHeader } from "@/components/portfolio/PageHeader";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  PHONE,
  openTopLevel,
} from "@/lib/portfolio-constants";

const TITLE = "Hire Sahil Siddiqui — Senior Frontend Engineer (React/TypeScript), Remote";
const DESCRIPTION =
  "Senior / Staff frontend engineer with 6+ years in React, TypeScript, and AWS. Open to remote roles from Bengaluru. Real-time dashboards, design systems, 20+ enterprise clients.";

export const Route = createFileRoute("/hire")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/hire" },
      { name: "twitter:card", content: "summary" },
      {
        name: "keywords",
        content:
          "hire senior frontend engineer, react developer for hire, typescript engineer remote, staff frontend engineer bengaluru, freelance react architect",
      },
    ],
    links: [{ rel: "canonical", href: "/hire" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: TITLE,
          description: DESCRIPTION,
          mainEntity: {
            "@type": "Person",
            name: "Sahil Siddiqui",
            jobTitle: "Senior Frontend Engineer",
            email: `mailto:${EMAIL}`,
            telephone: PHONE,
            seeks: {
              "@type": "Demand",
              name: "Senior / Staff Frontend Engineering roles (Remote)",
            },
            knowsAbout: [
              "React",
              "TypeScript",
              "Next.js",
              "TanStack",
              "Redux",
              "Frontend Architecture",
              "Design Systems",
              "Performance Optimization",
              "AWS",
            ],
            address: {
              "@type": "PostalAddress",
              addressLocality: "Bengaluru",
              addressCountry: "IN",
            },
            sameAs: [GITHUB_URL, LINKEDIN_URL],
          },
        }),
      },
    ],
  }),
  component: HirePage,
});

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="text-3xl font-semibold text-mint">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
        {title}
      </div>
      <div className="mt-3 text-sm text-muted-foreground space-y-2">{children}</div>
    </div>
  );
}

function HirePage() {
  return (
    <article className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow="for recruiters & hiring managers"
        title="Hire me"
        description="A 30-second brief for recruiters. Everything you need to decide if we should talk."
      />

      {/* Availability banner */}
      <div className="mb-10 flex flex-wrap items-center gap-3 rounded-2xl border border-mint/30 bg-mint/5 p-5">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-mint">
          <span className="inline-block size-1.5 rounded-full bg-mint live-dot" />
          Available now
        </span>
        <span className="text-sm text-muted-foreground">
          Senior / Staff Frontend · Remote (IST-friendly) · 2 month{"\u00a0"}notice
        </span>
        <div className="ml-auto flex flex-wrap gap-2">
          <a
            href={`mailto:${EMAIL}?subject=Senior%20Frontend%20Role`}
            className="inline-flex items-center gap-2 rounded-lg bg-mint px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            Email me →
          </a>
          <a
            href={resumeAsset.url}
            download="Sahil_Siddiqui_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-mint/40 bg-mint/10 px-4 py-2 text-sm font-medium text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
          >
            Resume ↓
          </a>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat value="6+ yrs" label="React in production" />
        <Stat value="20+" label="Enterprise clients" />
        <Stat value="1M+" label="Live records / dashboard" />
        <Stat value="3×" label="Build speed gains" />
      </div>

      {/* Brief grid */}
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Card title="What I'm looking for">
          <ul className="space-y-2">
            <li>• Senior or Staff frontend role at a product company</li>
            <li>• Fully remote, IST-compatible (±5h overlap)</li>
            <li>• React / TypeScript stack with real architectural ownership</li>
            <li>• Open to full-time, long-term contract, or fractional lead</li>
          </ul>
        </Card>
        <Card title="What I bring">
          <ul className="space-y-2">
            <li>• Architecture from scratch — design systems, routing, state, perf budgets</li>
            <li>• Real-time data UIs (AG Grid, Chart.js, virtualization at 1M+ rows)</li>
            <li>• Mentorship — measurably faster delivery and fewer prod bugs</li>
            <li>• AI-assisted workflow that compresses delivery time 30–40%</li>
          </ul>
        </Card>
        <Card title="Recent impact (Elocity)">
          <ul className="space-y-2">
            <li>• Led EV Admin Dashboard adopted by 20+ CPOs (Total Energy, Adani, Toronto Hydro)</li>
            <li>• 30+ reusable components, 3× build speed, −10MB bundle</li>
            <li>• Mentored 2 engineers — 25% faster delivery, 50% fewer prod bugs</li>
          </ul>
        </Card>
        <Card title="Logistics">
          <ul className="space-y-2">
            <li>• Based in Bengaluru, India 🇮🇳</li>
            <li>• Notice period: 2 Month</li>
            <li>• Compensation: market-rate Senior/Staff — happy to share specifics on a call</li>
            <li>• Work auth: India; open to EOR / contractor setups for global teams</li>
          </ul>
        </Card>
      </div>

      {/* Stack chips */}
      <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
          Primary stack
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "React",
            "TypeScript",
            "Next.js",
            "TanStack",
            "Redux",
            "Material-UI",
            "Tailwind",
            "AG Grid",
            "Vite",
            "Vitest",
            "AWS",
            "GitHub Actions",
          ].map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 rounded-3xl border border-mint/30 bg-surface p-8 sm:p-12">
        <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
          Let's set up a 20-minute intro.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Tell me about the role and team — I'll reply within 24 hours.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}?subject=Senior%20Frontend%20Role`}
            className="inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            {EMAIL} →
          </a>
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 rounded-lg border border-mint/40 bg-mint/10 px-5 py-3 text-sm font-medium text-mint"
          >
            {PHONE}
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            onClick={openTopLevel(LINKEDIN_URL)}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-5 py-3 text-sm font-medium transition-colors hover:border-mint/40"
          >
            LinkedIn ↗
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            onClick={openTopLevel(GITHUB_URL)}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-5 py-3 text-sm font-medium transition-colors hover:border-mint/40"
          >
            GitHub ↗
          </a>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Prefer the long version?{" "}
          <Link to="/" hash="work" className="text-mint hover:underline">
            See full experience →
          </Link>
        </p>
      </div>
    </article>
  );
}
