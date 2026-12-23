import type { ReactNode } from "react";
import { ObjectArt, type ObjectName } from "./objects";

export function Section({
  id,
  title,
  aside,
  object,
  children,
}: {
  id: string;
  title: string;
  aside?: ReactNode;
  /** Rolls in beside the title while scrolling. */
  object?: ObjectName;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mt-24 sm:mt-36 [&#projects]:mt-16 sm:[&#projects]:mt-20"
    >
      <header className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-12">
        <div className="flex items-center gap-4 sm:gap-6">
          <h2
            id={`${id}-title`}
            className="reveal text-4xl font-extrabold leading-none tracking-[-0.035em] sm:text-6xl"
          >
            {title}
          </h2>
          {object && (
            <div className="roll-in">
              <ObjectArt name={object} className="h-10 w-auto sm:h-16" />
            </div>
          )}
        </div>
        {aside && <div className="text-base text-muted-foreground">{aside}</div>}
      </header>
      {children}
    </section>
  );
}
