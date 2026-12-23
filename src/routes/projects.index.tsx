import { createFileRoute } from "@tanstack/react-router";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { dailyProjects } from "@/data/daily-projects";
import { breadcrumbSchema, jsonLd, pageHead, projectListSchema } from "@/lib/seo";

const DESCRIPTION =
  "Free web apps, games and developer tools by Sahil Siddiqui, a senior frontend developer. Each one opens in the browser with no sign-up, and its code is public.";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    ...pageHead({
      title: "Projects: web apps and developer tools | Sahil Siddiqui",
      description: DESCRIPTION,
      path: "/projects",
    }),
    scripts: [
      jsonLd(
        projectListSchema(dailyProjects),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]),
      ),
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <h1 className="text-5xl font-extrabold leading-none tracking-[-0.045em] sm:text-7xl">
        Projects
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
        Small, finished things you can open and use. No sign-up, and the code is public.
      </p>
      <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {dailyProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} as="h2" />
        ))}
      </div>
    </>
  );
}
