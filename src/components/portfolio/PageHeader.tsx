import type { ReactNode } from "react";

/**
 * Magazine-style section header.
 * - eyebrow is the editorial folio (e.g. "02 — WORK")
 * - title is the oversized display headline
 * - description sits as a subdued dek
 * - right slot floats to the trailing edge on desktop
 * A hairline rule under the header acts as the section spine.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  right,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <header className="mb-12 border-b border-white/10 pb-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-mint">
            <span className="inline-block h-px w-6 bg-mint/60" />
            <span>{eyebrow.replace(/·/g, "—").toUpperCase()}</span>
          </div>
          <h2 className="mt-4 text-balance text-4xl font-light leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h2>
          {description && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          )}
        </div>
        {right && (
          <div className="shrink-0 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            {right}
          </div>
        )}
      </div>
    </header>
  );
}
