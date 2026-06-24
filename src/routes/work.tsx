import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portfolio/PageHeader";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work Experience — Sahil Siddiqui" },
      {
        name: "description",
        content:
          "6+ years of frontend engineering experience. Senior Frontend Developer at Elocity Technologies and Project Engineer at Wipro.",
      },
      { property: "og:title", content: "Work Experience — Sahil Siddiqui" },
      {
        property: "og:description",
        content:
          "Elocity (2022–present) — leading the EV admin platform used by 20+ global operators. Wipro (2019–2022) — modernizing Fortune 500 stacks.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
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
    </>
  );
}
