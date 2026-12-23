import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import type { MediumPost } from "@/lib/medium.functions";
import { MEDIUM_URL } from "@/lib/portfolio-constants";
import { mediumPostsQuery } from "@/lib/queries";
import { formatDay } from "@/data/daily-projects";
import { Section } from "./Section";
import { textLink } from "./ui";

export function Writing({ posts: initialData }: { posts: MediumPost[] }) {
  const { data: posts } = useQuery({ ...mediumPostsQuery, initialData });

  return (
    <Section
      id="writing"
      title="Writing"
      object="bubble"
      aside={
        <a href={MEDIUM_URL} target="_blank" rel="noopener" className={textLink}>
          All posts on Medium
        </a>
      }
    >
      <Link
        to="/blog/senior-frontend-interview-guide"
        className="group block rounded-2xl bg-primary p-6 text-primary-foreground transition-colors hover:bg-foreground sm:p-10"
      >
        <h3 className="max-w-3xl text-balance text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
          Senior frontend interview guide
        </h3>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">
          State management, performance and architectural trade-offs: how to answer like an
          architect.
        </p>
      </Link>

      {posts.length > 0 ? (
        <ul className="mt-6">
          {posts.slice(0, 4).map((post) => (
            <li key={post.link} className="border-b border-border">
              <a
                href={post.link}
                target="_blank"
                rel="noopener"
                className="group grid gap-x-16 gap-y-1 py-6 lg:grid-cols-[1fr_9rem]"
              >
                <span className="text-xl font-semibold leading-snug tracking-[-0.015em] group-hover:text-primary sm:text-2xl">
                  {post.title}
                </span>
                <time className="text-base text-muted-foreground lg:text-right">
                  {formatDay(post.pubDate)}
                </time>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-base text-muted-foreground">
          Medium didn't answer just now. The link above goes straight to my posts.
        </p>
      )}
    </Section>
  );
}
