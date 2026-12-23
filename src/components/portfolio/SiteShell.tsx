import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { RESUME_URL } from "@/lib/assets";
import { GITHUB_URL, LINKEDIN_URL, MEDIUM_URL } from "@/lib/portfolio-constants";

const navItems = [
  { href: "/#projects", label: "Projects" },
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#writing", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

const footerLinks = [
  { href: GITHUB_URL, label: "GitHub" },
  { href: LINKEDIN_URL, label: "LinkedIn" },
  { href: MEDIUM_URL, label: "Medium" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>

      {/* Sticky only from tablet width up, so it doesn't cover a phone screen. */}
      <header className="site-header bg-background md:sticky md:top-0 md:z-50 md:border-b md:border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 px-5 py-3 sm:px-8">
          <Link
            to="/"
            viewTransition
            className="flex min-h-11 items-center text-lg font-extrabold tracking-[-0.02em]"
          >
            Sahil Siddiqui
          </Link>
          <a
            href={RESUME_URL}
            download="Sahil_Siddiqui_Resume.pdf"
            className="inline-flex min-h-10 items-center rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-colors hover:bg-primary md:order-last"
          >
            Resume
          </a>
          <nav aria-label="Main" className="w-full md:ml-auto md:w-auto">
            <ul className="-mx-1 flex justify-between text-[15px] font-medium sm:justify-start sm:gap-5 md:gap-7">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link inline-flex min-h-11 items-center px-1">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8 sm:pt-14">
        {children}
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-8 text-sm text-muted-foreground sm:px-8">
          <p>© {new Date().getFullYear()} Sahil Siddiqui, Bengaluru, India</p>
          <ul className="flex gap-6">
            <li>
              <Link to="/about" className="hover:text-primary">
                About
              </Link>
            </li>
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="me noreferrer"
                  className="hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
