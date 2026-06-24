import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import resumeAsset from "@/assets/resume.pdf.asset.json";

const navItems = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-mint/30 selection:text-mint-glow">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 sm:flex sm:justify-between">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2 font-mono text-sm transition-opacity hover:opacity-80"
          >
            <span className="inline-block size-2 rounded-full bg-mint live-dot" />
    <span className="truncate font-medium tracking-tight">Sahil Siddiqui</span>
          </Link>
          <nav className="hidden gap-6 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground sm:flex sm:items-center">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-mint"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/hire"
              className="inline-flex items-center gap-1.5 rounded-full border border-mint/40 bg-mint/5 px-3 py-1.5 text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
              activeProps={{ className: "bg-mint text-primary-foreground" }}
            >
              Hire me
            </Link>
            <a
              href={resumeAsset.url}
              download="Sahil_Siddiqui_Resume.pdf"
              className="transition-colors hover:text-mint"
            >
              Resume ↓
            </a>
          </nav>
        </div>
        {/* Mobile nav */}
        <nav className="flex gap-4 overflow-x-auto border-t border-border px-6 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 transition-colors hover:text-mint"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">{children}</main>

      <footer className="mx-auto mt-16 flex max-w-6xl flex-col items-start justify-between gap-3 border-t border-border px-6 py-8 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
        <div>© {new Date().getFullYear()} Sahil Siddiqui · Bengaluru</div>
        <div className="flex items-center gap-2">
          <span className="inline-block size-1.5 rounded-full bg-mint live-dot" />
          <span>system operational</span>
        </div>
      </footer>
    </div>
  );
}
