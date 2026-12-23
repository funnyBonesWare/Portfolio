import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { dailyProjects } from "@/data/daily-projects";
import { llmsText } from "@/lib/seo";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(llmsText(dailyProjects), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
