import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Suspense } from "react";
import type { MediumPost } from "@/lib/medium.functions";
import { MEDIUM_URL } from "@/lib/portfolio-constants";
import { mediumPostsQuery } from "@/lib/queries";
import { Section } from "./Section";
import { textLink } from "./ui";

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC", // same date on the server and in every visitor's browser
  });
}

function WritingSkeleton() {
  return (
    <div className="space-y-px">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-28 animate-pulse border-t border-white/10 bg-surface/30" />
      ))}
    </div>
  );
}

function ArticleRow({ post }: { post: MediumPost }) {
  return (
    <a
      href={post.link}
      target="_blank"
      rel="noreferrer"
      className="group grid gap-4 border-t border-white/10 py-6 transition-colors hover:bg-white/[0.02] md:grid-cols-[8rem_1fr_auto] md:gap-8 md:py-8"
    >
      <div className="text-xs text-mint">{formatDate(post.pubDate)}</div>
      <div className="min-w-0">
        <h3 className="text-xl font-light leading-snug tracking-tight transition-colors group-hover:text-mint sm:text-2xl">
          {post.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {post.excerpt}
        </p>
        {post.categories.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.categories.slice(0, 3).map((c) => (
              <span key={c} className="text-xs text-muted-foreground">
                #{c}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="self-start text-xs text-muted-foreground transition-colors group-hover:text-mint md:self-center">
        Read ↗
      </div>
    </a>
  );
}

function WritingList({ initialData }: { initialData: MediumPost[] }) {
  const { data: posts } = useSuspenseQuery({ ...mediumPostsQuery, initialData });

  if (!posts || posts.length === 0) {
    return (
      <div className="border border-dashed border-white/15 bg-surface/40 p-8 text-center text-sm text-muted-foreground">
        No posts yet. Head over to{" "}
        <a href={MEDIUM_URL} target="_blank" rel="noreferrer" className="text-mint hover:underline">
          Medium
        </a>
        . New articles sync here automatically.
      </div>
    );
  }

  const visible = posts.slice(0, 4);
  const hasMore = posts.length > 4;

  return (
    <>
      <div className="border-b border-white/10">
        {visible.map((p) => (
          <ArticleRow key={p.link} post={p} />
        ))}
      </div>
      {hasMore && (
        <div className="mt-8 flex justify-center">
          <a
            href={MEDIUM_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 border border-mint/40 bg-mint/5 px-5 py-3 text-xs text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
          >
            Read all {posts.length} posts on Medium
            <span className="transition-transform group-hover:translate-x-0.5">↗</span>
          </a>
        </div>
      )}
    </>
  );
}

export function Writing({ posts }: { posts: MediumPost[] }) {
  return (
    <Section
      id="writing"
      title="Writing"
      description={
        <>
          From{" "}
          <a href={MEDIUM_URL} target="_blank" rel="noreferrer" className={textLink}>
            @sahilsamimsiddiqui
          </a>{" "}
          on Medium. New posts appear within minutes of publishing.
        </>
      }
    >
      <p className="mb-8 text-base">
        <Link to="/blog/senior-frontend-interview-guide" className={textLink}>
          Read my senior frontend interview guide
        </Link>
      </p>
      <Suspense fallback={<WritingSkeleton />}>
        <WritingList initialData={posts} />
      </Suspense>
    </Section>
  );
}
