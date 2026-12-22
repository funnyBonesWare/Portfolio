import { SKILLS } from "@/data/resume";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {SKILLS.map((group) => (
          <div key={group.title}>
            <h3 className="text-lg font-normal text-mint">{group.title}</h3>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
