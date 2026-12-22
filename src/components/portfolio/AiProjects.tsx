import { AI_PROJECTS } from "@/data/resume";
import { ProjectList } from "./ProjectList";
import { Section } from "./Section";

export function AiProjects() {
  return (
    <Section id="ai-projects" title="AI projects">
      <div className="mb-4 empty:hidden">
        <ProjectList type="ai" />
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {AI_PROJECTS.map((project) => (
          <li key={project.title} className="flex flex-col border border-white/10 bg-surface p-6">
            <h3 className="text-xl font-normal tracking-tight">{project.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
            <p className="mt-auto pt-5 text-xs leading-relaxed text-mint">{project.tools}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
