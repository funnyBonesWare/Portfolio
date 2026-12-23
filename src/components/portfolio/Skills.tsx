import { SKILLS } from "@/data/resume";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills" object="braces">
      <dl>
        {SKILLS.map((group) => (
          <div
            key={group.title}
            className="grid gap-2 border-t border-border py-6 lg:grid-cols-[18rem_1fr] lg:gap-16"
          >
            <dt className="text-xl font-bold tracking-[-0.015em]">{group.title}</dt>
            <dd className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
