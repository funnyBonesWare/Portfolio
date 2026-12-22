import { createFileRoute } from "@tanstack/react-router";
import { AiProjects } from "@/components/portfolio/AiProjects";
import { Contact } from "@/components/portfolio/Contact";
import { Cover } from "@/components/portfolio/Cover";
import { GithubProjects } from "@/components/portfolio/GithubProjects";
import { ProjectList } from "@/components/portfolio/ProjectList";
import { Section } from "@/components/portfolio/Section";
import { Skills } from "@/components/portfolio/Skills";
import { Work } from "@/components/portfolio/Work";
import { Writing } from "@/components/portfolio/Writing";
import { hasPlugins } from "@/data/daily-projects";
import { PAGE_TITLE, SUMMARY } from "@/data/resume";
import { SITE_URL } from "@/lib/portfolio-constants";
import { githubReposQuery, mediumPostsQuery } from "@/lib/queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: SUMMARY },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: SUMMARY },
      { property: "og:url", content: `${SITE_URL}/` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  // Returned so the browser hydrates with the server's data instead of refetching it.
  loader: async ({ context }) => {
    const [posts, repos] = await Promise.all([
      context.queryClient.ensureQueryData(mediumPostsQuery),
      context.queryClient.ensureQueryData(githubReposQuery),
    ]);
    return { posts, repos };
  },
  // Let Netlify's CDN reuse the page, but never one where a fetch failed.
  headers: ({ loaderData }): Record<string, string> =>
    loaderData?.posts.length && loaderData.repos.length
      ? {
          "Netlify-CDN-Cache-Control":
            "public, durable, s-maxage=600, stale-while-revalidate=86400",
        }
      : {},
  component: Home,
});

function Home() {
  const { posts, repos } = Route.useLoaderData();
  return (
    <>
      <Cover />
      <Work />
      <AiProjects />
      <Section id="web-apps" title="Web apps">
        <ProjectList type="app" />
        <div className="mt-14">
          <GithubProjects repos={repos} />
        </div>
      </Section>
      {hasPlugins && (
        <Section id="plugins" title="Plugins">
          <ProjectList type="plugin" />
        </Section>
      )}
      <Skills />
      <Writing posts={posts} />
      <Contact />
    </>
  );
}
