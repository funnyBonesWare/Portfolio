import type { ReactNode } from "react";

export function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-24 md:scroll-mt-24">
      <header className="mb-10 border-b border-white/10 pb-6">
        <h2
          id={`${id}-title`}
          className="text-4xl font-light leading-tight tracking-tight sm:text-5xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </header>
      {children}
    </section>
  );
}
