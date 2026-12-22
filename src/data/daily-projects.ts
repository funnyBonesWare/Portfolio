import data from "./daily-projects.json";

/** Decides which section of the home page a project appears in. */
export type ProjectType = "app" | "ai" | "plugin";

export type DailyProject = {
  slug: string;
  type: ProjectType;
  title: string;
  summary: string;
  demo: string;
  repo: string;
  date: string;
  tags: string[];
  featured: boolean;
};

export const dailyProjects = data as DailyProject[];

/** Newest first. */
export function projectsOfType(type: ProjectType): DailyProject[] {
  return dailyProjects.filter((p) => p.type === type).sort((a, b) => b.date.localeCompare(a.date));
}

/** The Plugins section and its menu link stay hidden until there is a plugin to show. */
export const hasPlugins = dailyProjects.some((p) => p.type === "plugin");
