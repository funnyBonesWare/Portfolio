import { createFileRoute } from "@tanstack/react-router";
import {
  Cloud,
  Database,
  GitPullRequest,
  KanbanSquare,
  Route as RouteIcon,
  Sigma,
  Table2,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/portfolio/PageHeader";

export const Route = createFileRoute("/stack")({
  head: () => ({
    meta: [
      { title: "Stack — Sahil Siddiqui" },
      {
        name: "description",
        content:
          "Languages, frameworks, UI libraries, testing tools, cloud and CI/CD that Sahil uses to ship production frontends.",
      },
      { property: "og:title", content: "Stack — Sahil Siddiqui" },
      {
        property: "og:description",
        content:
          "React, TypeScript, Tailwind, AG Grid, AWS, GitHub Actions and more.",
      },
    ],
  }),
  component: StackPage,
});

const slugMap: Record<string, string> = {
  JavaScript: "javascript",
  TypeScript: "typescript",
  HTML5: "html5",
  CSS3: "css",
  "React.js": "react",
  Redux: "redux",
  "Next.js": "nextdotjs",
  TanStack: "reactquery",
  "Material-UI": "mui",
  Tailwind: "tailwindcss",
  "Shadcn UI": "shadcnui",
  "Ant Design": "antdesign",
  Vite: "vite",
  Webpack: "webpack",
  Vitest: "vitest",
  Jest: "jest",
  RTL: "testinglibrary",
  ESLint: "eslint",
  "GitHub Actions": "githubactions",
  "GitLab CI": "gitlab",
  Vercel: "vercel",
  Netlify: "netlify",
  Cursor: "cursor",
  CodeRabbit: "coderabbit",
  Copilot: "githubcopilot",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "AG Grid": Table2,
  "AWS S3": Database,
  CloudFront: Cloud,
  "Route 53": RouteIcon,
  Lambda: Sigma,
  "Code Reviews": GitPullRequest,
  "Agile/Scrum": KanbanSquare,
  Mentorship: Users,
};

const groups = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "HTML5", "CSS3"] },
  { title: "Frameworks", items: ["React.js", "Redux", "Next.js", "TanStack"] },
  {
    title: "UI & Tooling",
    items: [
      "Material-UI",
      "Ant Design",
      "Tailwind",
      "Shadcn UI",
      "AG Grid",
      "Vite",
      "Webpack",
    ],
  },
  { title: "Testing", items: ["Vitest", "Jest", "RTL", "ESLint"] },
  { title: "Cloud", items: ["AWS S3", "CloudFront", "Route 53", "Lambda"] },
  { title: "CI/CD", items: ["GitHub Actions", "GitLab CI", "Vercel", "Netlify"] },
  { title: "Practices", items: ["Code Reviews", "Agile/Scrum", "Mentorship"] },
  { title: "AI Tooling", items: ["Cursor", "CodeRabbit", "Copilot"] },
];

function StackPage() {
  return (
    <>
      <PageHeader
        eyebrow="04 · tools"
        title="Stack"
        description="The toolkit I reach for to ship fast, accessible, production-grade frontends."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {groups.map((g) => (
          <div
            key={g.title}
            className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-mint/30"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
              {g.title}
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {g.items.map((i) => {
                const slug = slugMap[i];
                const Icon = iconMap[i] ?? Cloud;
                return (
                  <li key={i} className="flex items-center gap-2.5">
                    {slug ? (
                      <img
                        src={`https://cdn.simpleicons.org/${slug}/a8ffd6`}
                        alt=""
                        width={14}
                        height={14}
                        loading="lazy"
                        className="size-3.5 shrink-0 opacity-90"
                      />
                    ) : iconMap[i] ? (
                      <Icon className="size-3.5 shrink-0 text-mint/90" />
                    ) : (
                      <span className="inline-block size-1.5 shrink-0 rounded-full bg-mint/60" />
                    )}
                    <span>{i}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
