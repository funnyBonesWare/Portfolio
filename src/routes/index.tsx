import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/portfolio/Contact";
import { Cover } from "@/components/portfolio/Cover";
import { GithubProjects } from "@/components/portfolio/GithubProjects";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Work } from "@/components/portfolio/Work";
import { Writing } from "@/components/portfolio/Writing";
import { dailyProjects } from "@/data/daily-projects";
import { PAGE_TITLE, SEARCH_DESCRIPTION } from "@/data/resume";
import { githubReposQuery, mediumPostsQuery } from "@/lib/queries";
import { jsonLd, pageHead, profilePageSchema, projectListSchema } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead({ title: PAGE_TITLE, description: SEARCH_DESCRIPTION, path: "/" }),
    scripts: [jsonLd(profilePageSchema, projectListSchema(dailyProjects))],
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
      <Projects />
      <GithubProjects repos={repos} />
      <Work />
      <Skills />
      <Writing posts={posts} />
      <Contact />
    </>
  );
}
