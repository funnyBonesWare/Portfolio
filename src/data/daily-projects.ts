import data from "./daily-projects.json";

/** Decides how a project is labelled and grouped. */
export type ProjectType = "app" | "ai" | "plugin";

export type DailyProject = {
  slug: string;
  type: ProjectType;
  title: string;
  /** What people search for, used in the page title instead of the type. */
  searchLabel?: string;
  /** One sentence, used on cards and as the search description. */
  summary: string;
  /** Two to four plain sentences that say what it is; shown on the project page. */
  description: string;
  highlights: string[];
  demo: string;
  repo: string;
  date: string;
  tags: string[];
  /** Flat colour behind the screenshot. */
  color: string;
  imageAlt: string;
  featured: boolean;
};

export const TYPE_LABEL: Record<ProjectType, string> = {
  app: "Web app",
  ai: "AI project",
  plugin: "Plugin",
};

/** Newest first. */
export const dailyProjects = [...(data as DailyProject[])].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const featuredProjects = dailyProjects.filter((p) => p.featured).slice(0, 3);
export const otherProjects = dailyProjects.filter((p) => !featuredProjects.includes(p));

export const projectPath = (slug: string) => `/projects/${slug}`;

/** Every project needs a 1200 by 750 screenshot here, named after its slug. */
export const projectImage = (slug: string) => `/images/projects/${slug}.jpg`;

export function formatDay(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC", // same date on the server and in every visitor's browser
  });
}
