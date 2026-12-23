import { Fragment } from "react";
import { AVAILABILITY, HEADLINE, INTRO } from "@/data/resume";
import { PORTRAIT_URL } from "@/lib/assets";
import { EMAIL } from "@/lib/portfolio-constants";
import { FloatingObjects } from "./FloatingObjects";
import { primaryButton, secondaryButton } from "./ui";

export function Cover() {
  return (
    <section
      aria-labelledby="cover-title"
      className="relative grid items-end gap-6 lg:grid-cols-[1fr_15rem] lg:gap-16"
    >
      <FloatingObjects />
      <div className="min-w-0">
        <h1
          id="cover-title"
          className="max-w-4xl text-balance text-[clamp(2.6rem,5.4vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.045em]"
        >
          {/* Each word rises out of its own line; the spaces keep it one sentence to read. */}
          {HEADLINE.split(" ").map((word, i) => (
            <Fragment key={word}>
              <span className="rise-line">
                <span className="rise" style={{ animationDelay: `${i * 55}ms` }}>
                  {word}
                </span>
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <p className="arrive mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          I'm <strong className="font-semibold text-foreground">Sahil Siddiqui</strong>, {INTRO}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href="#projects" className={primaryButton}>
            See projects
          </a>
          <a href={`mailto:${EMAIL}`} className={secondaryButton}>
            Email me
          </a>
        </div>
        <p className="mt-5 text-base text-muted-foreground">{AVAILABILITY}</p>
      </div>
      <img
        src={PORTRAIT_URL}
        alt="Sahil Siddiqui, senior frontend developer"
        width={720}
        height={960}
        fetchPriority="high"
        className="arrive aspect-square w-24 rounded-2xl bg-surface object-cover object-top max-lg:order-first lg:aspect-[4/5] lg:w-full"
      />
    </section>
  );
}
