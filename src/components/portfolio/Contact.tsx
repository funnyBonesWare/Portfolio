import { AVAILABILITY, EDUCATION } from "@/data/resume";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  MEDIUM_URL,
  PHONE,
  openTopLevel,
} from "@/lib/portfolio-constants";
import { Section } from "./Section";
import { textLink } from "./ui";

const PROFILES = [
  { label: "GitHub", href: GITHUB_URL, onClick: openTopLevel(GITHUB_URL) },
  { label: "LinkedIn", href: LINKEDIN_URL, onClick: openTopLevel(LINKEDIN_URL) },
  { label: "Medium", href: MEDIUM_URL },
];

export function Contact() {
  return (
    <Section id="contact" title="Contact" description={AVAILABILITY}>
      <ul className="space-y-3 text-lg">
        <li>
          <a href={`mailto:${EMAIL}`} className={`break-all ${textLink}`}>
            {EMAIL}
          </a>
        </li>
        <li>
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={textLink}>
            {PHONE}
          </a>
        </li>
      </ul>
      <ul className="mt-6 flex flex-wrap gap-6 text-base">
        {PROFILES.map(({ label, href, onClick }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer" onClick={onClick} className={textLink}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-2xl border-t border-white/10 pt-6 text-sm leading-relaxed text-muted-foreground">
        {EDUCATION}
      </p>
    </Section>
  );
}
