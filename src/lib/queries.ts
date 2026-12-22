import { queryOptions } from "@tanstack/react-query";
import { getGithubRepos, type GithubRepo } from "@/lib/github.functions";
import { getMediumPosts, type MediumPost } from "@/lib/medium.functions";

export const mediumPostsQuery = queryOptions({
  queryKey: ["medium-posts"],
  // An empty result means the fetch failed: keep what we already have.
  queryFn: async ({ client }) => {
    const posts = await getMediumPosts();
    return posts.length > 0
      ? posts
      : (client.getQueryData<MediumPost[]>(["medium-posts"]) ?? posts);
  },
  staleTime: 1000 * 60 * 10,
  gcTime: 1000 * 60 * 60,
});

export const githubReposQuery = queryOptions({
  queryKey: ["github-repos"],
  queryFn: async ({ client }) => {
    const repos = await getGithubRepos();
    return repos.length > 0
      ? repos
      : (client.getQueryData<GithubRepo[]>(["github-repos"]) ?? repos);
  },
  staleTime: 1000 * 60,
  gcTime: 1000 * 60 * 60,
});
