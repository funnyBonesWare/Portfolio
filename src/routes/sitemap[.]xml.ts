import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { dailyProjects, projectImage, projectPath } from "@/data/daily-projects";
import { absolute } from "@/lib/seo";

type Entry = { path: string; lastmod?: string; image?: string };

const newest = dailyProjects[0]?.date;

// New projects appear here on their own, dated, so search engines can see what changed.
const entries: Entry[] = [
  { path: "/", lastmod: newest },
  { path: "/about", lastmod: "2026-12-23" },
  { path: "/projects", lastmod: newest },
  ...dailyProjects.map((p) => ({
    path: projectPath(p.slug),
    lastmod: p.date,
    image: projectImage(p.slug),
  })),
  { path: "/blog/senior-frontend-interview-guide", lastmod: "2026-06-24" },
];

const toXml = ({ path, lastmod, image }: Entry) =>
  [
    "  <url>",
    `    <loc>${absolute(path)}</loc>`,
    lastmod && `    <lastmod>${lastmod}</lastmod>`,
    image && `    <image:image><image:loc>${absolute(image)}</image:loc></image:image>`,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(
          `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.map(toXml).join("\n")}
</urlset>`,
          {
            headers: {
              "Content-Type": "application/xml",
              "Cache-Control": "public, max-age=3600",
            },
          },
        ),
    },
  },
});
