import { ELOCITY, WIPRO } from "@/data/resume";
import { Section } from "./Section";

// Turns **text** into a highlighted number or fact.
function highlight(text: string) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-medium text-mint">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-muted-foreground marker:text-mint">
      {points.map((point) => (
        <li key={point}>{highlight(point)}</li>
      ))}
    </ul>
  );
}

function RoleHeading({ role }: { role: typeof ELOCITY | typeof WIPRO }) {
  return (
    <>
      <h3 className="text-2xl font-light tracking-tight sm:text-3xl">
        {role.role} at <span className="text-mint">{role.company}</span>
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {role.period}, {role.location}
      </p>
    </>
  );
}

export function Work() {
  return (
    <Section id="work" title="Work">
      <article>
        <RoleHeading role={ELOCITY} />
        <div className="mt-8 space-y-8">
          {ELOCITY.groups.map((group) => (
            <div
              key={group.title}
              className="grid gap-3 border-t border-white/10 pt-6 md:grid-cols-[16rem_1fr] md:gap-10"
            >
              <h4 className="text-xl font-normal tracking-tight">{group.title}</h4>
              <div>
                <p className="text-base leading-relaxed text-foreground">{group.summary}</p>
                <Points points={group.points} />
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="mt-14 border border-white/10 bg-surface p-6 sm:p-8">
        <RoleHeading role={WIPRO} />
        <Points points={WIPRO.points} />
      </article>
    </Section>
  );
}
