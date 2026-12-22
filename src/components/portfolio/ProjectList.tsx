import { useState } from "react";
import { projectsOfType, type DailyProject, type ProjectType } from "@/data/daily-projects";
import { secondaryButton, textLink } from "./ui";

const RECENT_COUNT = 6;

function formatDay(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC", // same date on the server and in every visitor's browser
  });
}

function ProjectCard({ project, large = false }: { project: DailyProject; large?: boolean }) {
  return (
    <article
      className={`flex min-w-0 flex-col border bg-surface ${
        large ? "border-mint/40 p-6 sm:p-10" : "border-white/10 p-6"
      }`}
    >
      <time dateTime={project.date} className="text-xs text-muted-foreground">
        {formatDay(project.date)}
      </time>
      <h3
        className={`mt-2 break-words font-light tracking-tight ${large ? "text-3xl sm:text-4xl" : "text-xl"}`}
      >
        {project.title}
      </h3>
      <p
        className={`mt-3 max-w-2xl leading-relaxed text-muted-foreground ${large ? "text-base" : "text-sm"}`}
      >
        {project.summary}
      </p>
      {project.tags.length > 0 && (
        <p className="mt-3 text-xs text-muted-foreground">{project.tags.join(", ")}</p>
      )}
      <div className="mt-auto flex gap-5 pt-5 text-sm">
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className={textLink}>
            Live demo<span className="sr-only"> of {project.title}</span>
          </a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className={textLink}>
            Code<span className="sr-only"> for {project.title}</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function ProjectList({ type }: { type: ProjectType }) {
  const [showAll, setShowAll] = useState(false);
  const projects = projectsOfType(type);
  if (projects.length === 0) return null;

  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const others = projects.filter((p) => !featured.includes(p));

  const visible = showAll ? others : others.slice(0, RECENT_COUNT);

  return (
    <div>
      {featured.length > 0 && (
        <div className="mb-4 grid gap-4">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} large />
          ))}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      {others.length > RECENT_COUNT && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll(!showAll)}
            className={secondaryButton}
          >
            {showAll ? "Show fewer" : `Show ${others.length - RECENT_COUNT} more`}
          </button>
        </div>
      )}
    </div>
  );
}
