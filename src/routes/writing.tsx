import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { getMediumPosts, type MediumPost } from "@/lib/medium.functions";
import { MEDIUM_URL } from "@/lib/portfolio-constants";

const mediumPostsQuery = queryOptions({
  queryKey: ["medium-posts"],
  queryFn: () => getMediumPosts(),
  staleTime: 1000 * 60 * 10,
  gcTime: 1000 * 60 * 60,
});

export const Route = createFileRoute("/writing")({
  head: () => ({
    meta: [
      { title: "Writing — Sahil Siddiqui" },
      {
        name: "description",
        content:
          "Latest articles by Sahil Siddiqui — auto-synced from Medium. Frontend architecture, React, performance, and engineering notes.",
      },
      { property: "og:title", content: "Writing — Sahil Siddiqui" },
      {
        property: "og:description",
        content: "Latest posts from medium.com/@sahilsamimsiddiqui.",
      },
    ],
  }),
  loader: ({ context }) => {
    // Fire-and-forget: don't block navigation on Medium RSS; Suspense shows skeleton.
    void context.queryClient.prefetchQuery(mediumPostsQuery);
  },
  component: WritingPage,
  errorComponent: ({ error }) => (
    <div className="p-6 font-mono text-sm text-destructive">{error.message}</div>
  ),
});

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function WritingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-48 animate-pulse rounded-2xl border border-border bg-surface/60"
        />
      ))}
    </div>
  );
}

function ArticleCard({ post }: { post: MediumPost }) {
  return (
    <a
      href={post.link}
      target="_blank"
      rel="noreferrer"
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/40 hover:shadow-[0_24px_60px_-30px_oklch(0.82_0.18_165/0.45)]"
    >
      {post.thumbnail && (
        <div className="aspect-[16/9] w-full overflow-hidden bg-surface-2">
          <img
            src={post.thumbnail}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
          <span>{formatDate(post.pubDate)}</span>
          <span className="text-muted-foreground transition-colors group-hover:text-mint">↗</span>
        </div>
        <h2 className="mt-3 text-lg font-medium leading-snug tracking-tight line-clamp-2">
          {post.title}
        </h2>
        <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
        {post.categories.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.categories.slice(0, 3).map((c) => (
              <span
                key={c}
                className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}

function WritingList() {
  const { data: posts } = useSuspenseQuery(mediumPostsQuery);

  if (!posts || posts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface/40 p-8 text-center text-sm text-muted-foreground">
        No posts yet. Head over to{" "}
        <a
          href={MEDIUM_URL}
          target="_blank"
          rel="noreferrer"
          className="text-mint hover:underline"
        >
          Medium
        </a>{" "}
        — new articles sync here automatically.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <ArticleCard key={p.link} post={p} />
      ))}
    </div>
  );
}

function WritingPage() {
  return (
    <>
      <PageHeader
        eyebrow="05 · writing"
        title="Writing"
        description={
          <>
            Auto-synced from{" "}
            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noreferrer"
              className="text-mint hover:underline"
            >
              @sahilsamimsiddiqui
            </a>{" "}
            — new posts appear here within minutes of publishing.
          </>
        }
        right={
          <a
            href={MEDIUM_URL}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-mint"
          >
            All posts ↗
          </a>
        }
      />
      <Suspense fallback={<WritingSkeleton />}>
        <WritingList />
      </Suspense>
    </>
  );
}
