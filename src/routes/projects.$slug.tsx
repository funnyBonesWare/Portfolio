import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ProjectCard, ProjectShot } from "@/components/portfolio/ProjectCard";
import { primaryButton, secondaryButton } from "@/components/portfolio/ui";
import {
  dailyProjects,
  formatDay,
  projectImage,
  projectPath,
  TYPE_LABEL,
} from "@/data/daily-projects";
import { breadcrumbSchema, jsonLd, pageHead, projectSchema } from "@/lib/seo";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = dailyProjects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData: project }) => {
    if (!project) return {};
    const path = projectPath(project.slug);
    return {
      ...pageHead({
        title: `${project.title}: ${project.searchLabel ?? TYPE_LABEL[project.type]} by Sahil Siddiqui`,
        description: project.summary,
        path,
        image: projectImage(project.slug),
        imageAlt: project.imageAlt,
        imageHeight: 750,
      }),
      scripts: [
        jsonLd(
          projectSchema(project),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.title, path },
          ]),
        ),
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const more = dailyProjects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <article>
        <nav aria-label="Breadcrumb">
          <Link
            to="/projects"
            viewTransition
            className="inline-flex min-h-11 items-center text-base font-medium text-primary hover:underline"
          >
            All projects
          </Link>
        </nav>
        <header className="mt-4 flex flex-wrap items-end justify-between gap-8">
          <div className="min-w-0 max-w-3xl">
            <h1 className="text-5xl font-extrabold leading-none tracking-[-0.045em] sm:text-7xl">
              {project.title}
            </h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed sm:text-xl">{project.summary}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={project.demo} target="_blank" rel="noopener" className={primaryButton}>
              Open {project.title}
            </a>
            <a href={project.repo} target="_blank" rel="noopener" className={secondaryButton}>
              View code
            </a>
          </div>
        </header>
        <div className="mt-10">
          <ProjectShot project={project} eager />
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_16rem] lg:gap-16">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-[-0.03em]">What it is</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <h2 className="mt-10 text-3xl font-bold tracking-[-0.03em]">What it does</h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-lg leading-relaxed text-muted-foreground marker:text-primary">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <dl className="space-y-5 text-base">
            <div>
              <dt className="font-semibold">Type</dt>
              <dd className="text-muted-foreground">{TYPE_LABEL[project.type]}</dd>
            </div>
            <div>
              <dt className="font-semibold">Published</dt>
              <dd className="text-muted-foreground">
                <time dateTime={project.date}>{formatDay(project.date)}</time>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Built with</dt>
              <dd className="text-muted-foreground">{project.tags.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </article>
      {more.length > 0 && (
        <aside aria-labelledby="more-title" className="mt-24">
          <h2 id="more-title" className="text-3xl font-bold tracking-[-0.03em]">
            More projects
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {more.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </aside>
      )}
    </>
  );
}
