import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import resumeAsset from "@/assets/resume.pdf.asset.json";

const navItems = [
  { href: "#work", label: "Work", num: "02" },
  { href: "#projects", label: "Projects", num: "03" },
  { href: "#stack", label: "Stack", num: "04" },
  { href: "#writing", label: "Writing", num: "05" },
  { href: "#contact", label: "Hire", num: "06" },
] as const;

const ISSUE_LABEL = "VOL.06 — JUN'26";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-mint/30 selection:text-mint-glow">
      {/* Editorial masthead ribbon */}
      <div className="border-b border-white/10 bg-background/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <span>Portfolio — Sahil Siddiqui</span>
          <span className="hidden sm:inline">Senior Frontend · React / TS</span>
          <span className="text-mint">{ISSUE_LABEL}</span>
        </div>
      </div>

      {/* Sticky nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 sm:flex sm:justify-between">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 text-sm transition-opacity hover:opacity-80"
          >
            <span className="inline-block size-2 rounded-full bg-mint live-dot" />
            <span className="truncate font-medium tracking-tight">Sahil Siddiqui</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:inline">
              / SS
            </span>
          </Link>
          <nav className="hidden gap-7 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground sm:flex sm:items-center">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group inline-flex items-baseline gap-1.5 transition-colors hover:text-mint"
              >
                <span className="text-mint/50 transition-colors group-hover:text-mint">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href={resumeAsset.url}
              download="Sahil_Siddiqui_Resume.pdf"
              className="inline-flex items-center gap-1.5 border border-mint/40 bg-mint/5 px-3 py-1.5 text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
            >
              Resume ↓
            </a>
          </nav>
        </div>
        {/* Mobile nav */}
        <nav className="flex gap-5 overflow-x-auto border-t border-white/10 px-6 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 transition-colors hover:text-mint"
            >
              <span className="text-mint/50">{item.num}</span> {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-14 sm:py-20">{children}</main>

      {/* Colophon footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-mint">
              Colophon
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Set in Lexend Deca. Built with TanStack Start, React 19, Tailwind v4.
              Hand-coded, no templates. Hosted on Cloudflare.
            </p>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-mint">
              Index
            </div>
            <ul className="mt-3 space-y-1.5 font-mono text-xs text-muted-foreground">
              {navItems.map((i) => (
                <li key={i.href}>
                  <a href={i.href} className="hover:text-mint">
                    <span className="text-mint/50">{i.num}</span> — {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:text-right">
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-mint">
              {ISSUE_LABEL}
            </div>
            <p className="mt-3 font-mono text-xs text-muted-foreground">
              © {new Date().getFullYear()} Sahil Siddiqui — Bengaluru, IST.
            </p>
            <div className="mt-2 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:justify-end">
              <span className="inline-block size-1.5 rounded-full bg-mint live-dot" />
              <span>system operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
