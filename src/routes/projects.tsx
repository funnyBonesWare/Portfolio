import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { featuredProjects } from "@/data/projects";
import { GITHUB_URL, openTopLevel } from "@/lib/portfolio-constants";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Sahil Siddiqui" },
      {
        name: "description",
        content:
          "Selected open-source projects and side builds by Sahil Siddiqui — React, TypeScript, and frontend tooling.",
      },
      { property: "og:title", content: "Projects — Sahil Siddiqui" },
      {
        property: "og:description",
        content: "Hand-picked repos from github.com/funnyBonesWare.",
      },
    ],
  }),
  component: ProjectsPage,
});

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

function ProjectsPage() {
  return (
    <>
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
    </>
  );
}
