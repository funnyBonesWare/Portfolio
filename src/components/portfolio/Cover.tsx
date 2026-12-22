import { AVAILABILITY, FIGURES, HEADLINE, INTRO } from "@/data/resume";
import { PORTRAIT_URL, RESUME_URL } from "@/lib/assets";
import { EMAIL } from "@/lib/portfolio-constants";
import { primaryButton, secondaryButton } from "./ui";

export function Cover() {
  return (
    <section aria-labelledby="cover-title">
      <div className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <p className="text-sm text-mint">{AVAILABILITY}</p>
          <h1
            id="cover-title"
            className="mt-5 text-balance text-4xl font-light leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {HEADLINE}
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            I'm <span className="text-foreground">Sahil Siddiqui</span>, {INTRO}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={RESUME_URL} download="Sahil_Siddiqui_Resume.pdf" className={primaryButton}>
              Download resume
            </a>
            <a href={`mailto:${EMAIL}`} className={secondaryButton}>
              Email me
            </a>
          </div>
        </div>
        <img
          src={PORTRAIT_URL}
          alt="Portrait of Sahil Siddiqui"
          width={320}
          height={400}
          loading="eager"
          className="aspect-[4/5] w-full max-w-sm justify-self-center border border-white/10 bg-surface object-cover object-top"
        />
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-white/10 py-8 md:grid-cols-4">
        {FIGURES.map((figure) => (
          <div key={figure.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 text-sm text-muted-foreground">{figure.label}</dt>
            <dd className="text-4xl font-light text-mint sm:text-5xl">{figure.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
