import { Link } from "@tanstack/react-router";
import { featuredProjects, otherProjects } from "@/data/daily-projects";
import { AI_PROJECTS } from "@/data/resume";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";
import { textLink } from "./ui";

const RECENT_COUNT = 6;

export function Projects() {
  const oddFeatured = featuredProjects.length % 2 === 1;
  return (
    <Section
      id="projects"
      title="Projects"
      aside={
        <Link to="/projects" viewTransition className={textLink}>
          All projects
        </Link>
      }
    >
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {featuredProjects.map((project, i) => (
          <div key={project.slug} className={oddFeatured && i === 0 ? "md:col-span-2" : undefined}>
            <ProjectCard project={project} large />
          </div>
        ))}
      </div>
      {otherProjects.length > 0 && (
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.slice(0, RECENT_COUNT).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}

      <div id="ai-projects" className="mt-20 rounded-2xl bg-surface p-6 sm:p-10">
        <h3 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">AI agents</h3>
        <ul className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {AI_PROJECTS.map((project) => (
            <li key={project.title}>
              <h4 className="text-lg font-semibold tracking-[-0.01em]">{project.title}</h4>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground">{project.tools}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
