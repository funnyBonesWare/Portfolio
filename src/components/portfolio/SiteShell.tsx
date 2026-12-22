import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { hasPlugins } from "@/data/daily-projects";
import { RESUME_URL } from "@/lib/assets";

const navItems = [
  { href: "/#work", label: "Work" },
  { href: "/#ai-projects", label: "AI projects" },
  { href: "/#web-apps", label: "Web apps" },
  ...(hasPlugins ? [{ href: "/#plugins", label: "Plugins" }] : []),
  { href: "/#skills", label: "Skills" },
  { href: "/#writing", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-mint/30 selection:text-mint-glow">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-mint focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>

      {/* Sticky only from tablet width up, so it doesn't cover a phone screen. */}
      <header className="border-b border-white/10 bg-background/90 backdrop-blur-md md:sticky md:top-0 md:z-50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3">
          <Link to="/" className="flex min-h-11 items-center gap-2.5 text-sm font-medium">
            <span aria-hidden="true" className="inline-block size-2 rounded-full bg-mint" />
            Sahil Siddiqui
          </Link>
          <a
            href={RESUME_URL}
            download="Sahil_Siddiqui_Resume.pdf"
            className="inline-flex min-h-10 items-center border border-mint/50 px-3 text-sm text-mint transition-colors hover:bg-mint hover:text-primary-foreground md:order-last"
          >
            Resume
          </a>
          <nav aria-label="Main" className="w-full md:ml-auto md:w-auto">
            <ul className="flex flex-wrap gap-x-5 text-sm text-muted-foreground">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-9 items-center transition-colors hover:text-mint"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
        {children}
      </main>

      <footer className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sahil Siddiqui, Bengaluru.
        </p>
      </footer>
    </div>
  );
}
