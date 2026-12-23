import { createFileRoute, Link } from "@tanstack/react-router";
import { SOCIAL_IMAGE } from "@/lib/assets";
import { SITE_URL } from "@/lib/portfolio-constants";

const TITLE = "Senior Frontend Interview Guide: How to Answer Like an Architect";
const DESCRIPTION =
  "A senior frontend interview guide covering state management patterns, performance optimization, and architectural trade-offs, and how to answer front end interview questions like an architect, not a junior.";
const PATH = `${SITE_URL}/blog/senior-frontend-interview-guide`;
const PUBLISHED = "2026-06-24";

export const Route = createFileRoute("/blog/senior-frontend-interview-guide")({
  head: () => ({
    meta: [
      { title: `${TITLE} | Sahil Siddiqui` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: PATH },
      { property: "article:author", content: "Sahil Siddiqui" },
      { property: "article:published_time", content: PUBLISHED },
      { property: "og:image", content: `${SITE_URL}${SOCIAL_IMAGE}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${SITE_URL}${SOCIAL_IMAGE}` },
    ],
    links: [{ rel: "canonical", href: PATH }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          datePublished: PUBLISHED,
          author: {
            "@type": "Person",
            name: "Sahil Siddiqui",
            "@id": `${SITE_URL}/#person`,
            url: SITE_URL,
          },
          image: `${SITE_URL}${SOCIAL_IMAGE}`,
          mainEntityOfPage: PATH,
          keywords: [
            "front end interview questions",
            "senior frontend interview",
            "frontend architecture",
            "react interview",
            "state management",
            "performance optimization",
          ],
        }),
      },
    ],
  }),
  component: ArticlePage,
});

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-12 md:scroll-mt-24 text-2xl font-medium tracking-tight sm:text-3xl">
      {children}
    </h2>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-6 text-lg font-medium tracking-tight">{children}</h3>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{children}</p>;
}

function UL({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-muted-foreground">{children}</ul>
  );
}

function LI({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-primary" />
      <span>{children}</span>
    </li>
  );
}

function ArticlePage() {
  return (
    <article className="mx-auto max-w-2xl">
      <Link to="/" className="text-xs text-muted-foreground transition-colors hover:text-primary">
        ← Back home
      </Link>

      <header className="mt-6">
        <div className="text-xs text-primary">Guide, updated June 2026</div>
        <h1 className="mt-3 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-5 text-pretty text-base text-muted-foreground sm:text-lg">
          The difference between a mid-level and a senior frontend engineer in an interview is
          rarely <em>what</em> they know — it's <em>how</em> they reason about trade-offs. Here's a
          working playbook for senior-level front end interview questions, drawn from 7+ years
          building with React and TypeScript.
        </p>
      </header>

      <nav
        aria-label="Table of contents"
        className="mt-10 rounded-2xl border border-border bg-surface p-5"
      >
        <div className="text-xs text-muted-foreground">On this page</div>
        <ol className="mt-3 space-y-2 text-sm">
          <li>
            <a href="#mindset" className="hover:text-primary">
              1 · The senior mindset shift
            </a>
          </li>
          <li>
            <a href="#state" className="hover:text-primary">
              2 · State management patterns
            </a>
          </li>
          <li>
            <a href="#perf" className="hover:text-primary">
              3 · Performance optimization
            </a>
          </li>
          <li>
            <a href="#architecture" className="hover:text-primary">
              4 · Architectural trade-offs
            </a>
          </li>
          <li>
            <a href="#system-design" className="hover:text-primary">
              5 · System design questions
            </a>
          </li>
          <li>
            <a href="#anti" className="hover:text-primary">
              6 · Answers that get you rejected
            </a>
          </li>
        </ol>
      </nav>

      <H2 id="mindset">1 · The senior mindset shift</H2>
      <P>
        Junior answers describe APIs. Senior answers describe <em>decisions</em>. When an
        interviewer asks "how does React's reconciler work?", they don't want a transcript of the
        docs — they want to know whether you've ever debugged a slow tree, what you measured, and
        what you changed.
      </P>
      <P>The pattern that works in almost every senior round:</P>
      <UL>
        <LI>
          <strong>Restate the problem.</strong> Confirm the constraint before answering. "Are we
          optimizing for first paint or for interaction latency?"
        </LI>
        <LI>
          <strong>Name the trade-off.</strong> Every good answer has a downside. Saying it out loud
          signals seniority.
        </LI>
        <LI>
          <strong>Anchor in a real example.</strong> "On the EV charging platform we used AG Grid's
          server-side row model because…" beats any abstract explanation.
        </LI>
      </UL>

      <H2 id="state">2 · State management patterns</H2>
      <P>
        Expect a question like{" "}
        <em>"When would you reach for Redux vs Zustand vs TanStack Query vs Context?"</em>. The
        wrong answer is a feature comparison. The right answer classifies state first.
      </P>
      <H3>Classify state before you pick a tool</H3>
      <UL>
        <LI>
          <strong>Server cache</strong> (data that lives on a server and you're mirroring locally) →
          TanStack Query / RTK Query. Don't put this in Redux by hand.
        </LI>
        <LI>
          <strong>URL state</strong> (filters, sort, pagination) → search params via your router. It
          survives refresh and is shareable for free.
        </LI>
        <LI>
          <strong>Ephemeral UI state</strong> (modal open, hover, focus) → local{" "}
          <code>useState</code>. Lifting it to a store is overkill.
        </LI>
        <LI>
          <strong>Cross-cutting client state</strong> (auth user, theme, feature flags) → Context or
          a tiny store like Zustand/Jotai.
        </LI>
        <LI>
          <strong>Heavy synchronous derived state</strong> (Excel-like grids, collaborative editors)
          → a normalized store with selectors (Redux Toolkit, Zustand with{" "}
          <code>subscribeWithSelector</code>).
        </LI>
      </UL>
      <P>
        Saying "we kept server state out of Redux" instantly separates you from candidates who treat
        Redux as a database.
      </P>

      <H2 id="perf">3 · Performance optimization</H2>
      <P>
        The trap is jumping to <code>useMemo</code> and <code>React.memo</code>. Seniors measure
        first, then choose the cheapest fix that moves the metric.
      </P>
      <H3>A reasoning order interviewers reward</H3>
      <UL>
        <LI>
          <strong>What metric?</strong> LCP, INP, TTI, bundle size — they have different fixes.
        </LI>
        <LI>
          <strong>Network or CPU?</strong> Lighthouse and the Performance panel tell you in 30
          seconds. Don't guess.
        </LI>
        <LI>
          <strong>Ship less first.</strong> Code-splitting, route-level lazy loading, tree-shaking,
          dropping a 200KB date library — usually higher ROI than memoization.
        </LI>
        <LI>
          <strong>Render less second.</strong> Stable props, list virtualization, component-level
          memo on hot paths only.
        </LI>
        <LI>
          <strong>Compute less third.</strong> <code>useMemo</code> for genuinely expensive
          derivations, web workers for parsing/CRDT/heavy math.
        </LI>
      </UL>
      <P>
        Concrete number beats theory. "We cut bundle size by 10MB and made builds 3x faster with
        code splitting and React profiling" lands better than "we used <code>React.memo</code>".
      </P>

      <H2 id="architecture">4 · Architectural trade-offs</H2>
      <P>
        Senior interviews almost always include open-ended design questions:{" "}
        <em>"How would you structure a multi-tenant dashboard for 50 engineers?"</em>. There's no
        right answer; there's a right <em>shape</em>.
      </P>
      <UL>
        <LI>
          <strong>Boundaries before files.</strong> Talk about domain boundaries (billing,
          analytics, admin) before folder structure. Then explain how a feature can ship end-to-end
          inside one boundary without reaching across.
        </LI>
        <LI>
          <strong>Public vs internal API.</strong> Every module should have a documented surface (an{" "}
          <code>index.ts</code> barrel or explicit exports) and everything else is private.
        </LI>
        <LI>
          <strong>Composition over inheritance, and over premature abstraction.</strong> Wait for
          the third duplicate before abstracting.
        </LI>
        <LI>
          <strong>SSR vs SPA vs SSG.</strong> Be ready to defend the choice. SEO, auth,
          time-to-interactive, and cache cost all push different ways.
        </LI>
        <LI>
          <strong>Design system ownership.</strong> Who can add a token? Who can break one? Tokens
          centralize change; component variants prevent fork drift.
        </LI>
      </UL>

      <H2 id="system-design">5 · System design questions</H2>
      <P>
        Treat them like a 45-minute consulting engagement: clarify, scope, sketch, then deep-dive
        into one risky piece.
      </P>
      <UL>
        <LI>
          <strong>Real-time dashboards.</strong> Lead with the data model and the refresh contract
          (poll vs SSE vs WebSocket). The UI is the easy part.
        </LI>
        <LI>
          <strong>Authentication.</strong> Distinguish session vs token, refresh rotation, and where
          you put the boundary (edge, middleware, client guard). Never put authorization decisions
          only on the client.
        </LI>
        <LI>
          <strong>Offline-first.</strong> Optimistic UI is a UX choice; conflict resolution is the
          architecture choice. Name a strategy (LWW, CRDT, manual merge).
        </LI>
        <LI>
          <strong>Micro-frontends.</strong> Have a strong opinion. The cost is real (build
          orchestration, shared deps, perf). The win is org scaling, not tech.
        </LI>
      </UL>

      <H2 id="anti">6 · Answers that get you rejected</H2>
      <UL>
        <LI>
          "I just use whatever the team is using." Fine for a mid-level. Senior is expected to
          influence what the team uses.
        </LI>
        <LI>
          "I haven't had to think about that." Almost always avoidable — pivot to the closest real
          problem you have solved.
        </LI>
        <LI>
          Memorized definitions with no example. If you can't ground it in a project, interviewers
          assume you read it last night.
        </LI>
        <LI>
          Defensive tone on code review feedback. Disagreement is fine; certainty without a
          measurement isn't.
        </LI>
      </UL>

      <section className="mt-16 rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:p-8">
        <h2 className="text-2xl font-medium tracking-tight">
          Interviewing senior frontend candidates yourself?
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          I'm currently open to senior and staff frontend roles.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/"
            hash="contact"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            Get in touch →
          </Link>
          <Link
            to="/"
            hash="work"
            className="inline-flex items-center gap-2 rounded-lg border border-primary/40 px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
          >
            See my work
          </Link>
        </div>
      </section>
    </article>
  );
}
