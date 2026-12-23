import { AVAILABILITY } from "@/data/resume";
import { RESUME_URL } from "@/lib/assets";
import { EMAIL, LINKEDIN_URL } from "@/lib/portfolio-constants";
import { ObjectPile } from "./ObjectPile";
import { Section } from "./Section";
import { primaryButton, secondaryButton } from "./ui";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-2xl text-xl leading-relaxed text-muted-foreground">{AVAILABILITY}</p>
      <a
        href={`mailto:${EMAIL}`}
        className="mt-6 inline-block break-all text-[clamp(1.4rem,4.2vw,3.25rem)] font-bold leading-tight tracking-[-0.035em] text-primary underline decoration-2 underline-offset-8 hover:text-foreground"
      >
        {EMAIL}
      </a>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href={RESUME_URL} download="Sahil_Siddiqui_Resume.pdf" className={primaryButton}>
          Download resume
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="me noopener" className={secondaryButton}>
          LinkedIn
        </a>
      </div>
      <ObjectPile />
    </Section>
  );
}
