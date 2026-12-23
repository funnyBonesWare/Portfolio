import type { ReactNode } from "react";

export function Section({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mt-24 sm:mt-36 [&#projects]:mt-16 sm:[&#projects]:mt-20"
    >
      <header className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-12">
        <h2
          id={`${id}-title`}
          className="reveal text-4xl font-extrabold leading-none tracking-[-0.035em] sm:text-6xl"
        >
          {title}
        </h2>
        {aside && <div className="text-base text-muted-foreground">{aside}</div>}
      </header>
      {children}
    </section>
  );
}
