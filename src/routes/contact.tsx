import { createFileRoute } from "@tanstack/react-router";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import { PageHeader } from "@/components/portfolio/PageHeader";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  PHONE,
  openTopLevel,
} from "@/lib/portfolio-constants";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sahil Siddiqui" },
      {
        name: "description",
        content:
          "Get in touch with Sahil Siddiqui — open to senior / staff frontend roles, architecture consulting, and freelance work.",
      },
      { property: "og:title", content: "Contact — Sahil Siddiqui" },
      {
        property: "og:description",
        content: "Email, phone, GitHub, LinkedIn — all the ways to reach Sahil.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="06 · contact" title="Let's talk" />

      <div className="relative overflow-hidden rounded-3xl border border-mint/30 bg-surface p-8 sm:p-14">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute -right-20 -top-20 size-64 rounded-full bg-mint/20 blur-3xl" />
        <div className="relative">
          <h2 className="max-w-2xl text-balance text-4xl font-medium tracking-tight sm:text-5xl">
            Have a hard frontend problem?{" "}
            <span className="text-mint-gradient italic">Let's solve it.</span>
          </h2>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Currently open to senior / staff frontend roles, architecture consulting, and
            interesting freelance.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              {EMAIL} →
            </a>
            <a
              href={resumeAsset.url}
              download="Sahil_Siddiqui_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-mint/40 bg-mint/10 px-5 py-3 text-sm font-medium text-mint transition-colors hover:bg-mint hover:text-primary-foreground"
            >
              Download Resume ↓
            </a>
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-5 py-3 text-sm font-medium transition-colors hover:border-mint/40"
            >
              {PHONE}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              onClick={openTopLevel(GITHUB_URL)}
              className="transition-colors hover:text-mint"
            >
              GitHub ↗
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              onClick={openTopLevel(LINKEDIN_URL)}
              className="transition-colors hover:text-mint"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
