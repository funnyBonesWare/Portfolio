import { Link } from "@tanstack/react-router";
import { formatDay, projectImage, TYPE_LABEL, type DailyProject } from "@/data/daily-projects";
import { textLink } from "./ui";

/** The screenshot sits on the project's own flat colour, like a print in a coloured mount. */
export function ProjectShot({ project, eager }: { project: DailyProject; eager?: boolean }) {
  return (
    <div
      className="project-shot overflow-hidden rounded-2xl p-[6%] pb-0"
      // The same name on the card and the project page lets one grow into the other.
      style={{ backgroundColor: project.color, viewTransitionName: `shot-${project.slug}` }}
    >
      <img
        src={projectImage(project.slug)}
        alt={project.imageAlt}
        width={1200}
        height={750}
        loading={eager ? "eager" : "lazy"}
        className="aspect-[16/10] w-full translate-y-px rounded-t-lg border border-b-0 border-foreground/80 object-cover object-top spring-shot"
      />
    </div>
  );
}

export function ProjectCard({
  project,
  large = false,
  as: Heading = "h3",
}: {
  project: DailyProject;
  large?: boolean;
  as?: "h2" | "h3";
}) {
  return (
    <article className="group relative min-w-0">
      <ProjectShot project={project} eager={large} />
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Heading
          className={`font-bold tracking-[-0.025em] ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}
        >
          {/* Covers the whole card; the demo and code links sit above it. */}
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            viewTransition
            className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="text-sm text-muted-foreground">
          {TYPE_LABEL[project.type]}, <time dateTime={project.date}>{formatDay(project.date)}</time>
        </p>
      </div>
      <p
        className={`mt-2 max-w-xl leading-relaxed text-muted-foreground ${large ? "text-lg" : "text-base"}`}
      >
        {project.summary}
      </p>
      <p className="relative z-10 mt-3 flex w-fit gap-5 text-base">
        <a href={project.demo} target="_blank" rel="noopener" className={textLink}>
          Open it<span className="sr-only">: {project.title}</span>
        </a>
        <a href={project.repo} target="_blank" rel="noopener" className={textLink}>
          Code<span className="sr-only"> for {project.title}</span>
        </a>
      </p>
    </article>
  );
}
