import { EDUCATION, ELOCITY, FIGURES, WIPRO } from "@/data/resume";
import { CountUp } from "./CountUp";
import { Section } from "./Section";

// Turns **text** into an emphasised number or fact.
function emphasise(text: string) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-foreground">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-muted-foreground marker:text-primary">
      {points.map((point) => (
        <li key={point}>{emphasise(point)}</li>
      ))}
    </ul>
  );
}

function Role({ role }: { role: typeof ELOCITY | typeof WIPRO }) {
  return (
    <header>
      <h3 className="text-2xl font-bold leading-tight tracking-[-0.025em] sm:text-3xl">
        {role.company}
      </h3>
      <p className="mt-2 text-base">{role.role}</p>
      <p className="mt-1 text-base text-muted-foreground">
        {role.period}
        <br />
        {role.location}
      </p>
    </header>
  );
}

const ROW = "grid gap-8 border-t border-border pt-8 lg:grid-cols-[18rem_1fr] lg:gap-16";

export function Work() {
  return (
    <Section id="work" title="Work" object="plug">
      <dl className="mb-14 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
        {FIGURES.map((figure) => (
          <div key={figure.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-base text-muted-foreground">{figure.label}</dt>
            <dd className="text-5xl font-extrabold tracking-[-0.04em] text-primary sm:text-6xl">
              <CountUp value={figure.value} />
            </dd>
          </div>
        ))}
      </dl>

      <article className={ROW}>
        <Role role={ELOCITY} />
        <div className="max-w-3xl space-y-10">
          {ELOCITY.groups.map((group) => (
            <div key={group.title}>
              <h4 className="text-xl font-bold tracking-[-0.015em]">{group.title}</h4>
              <p className="mt-2 text-lg leading-relaxed">{group.summary}</p>
              <Points points={group.points} />
            </div>
          ))}
        </div>
      </article>

      <article className={`mt-14 ${ROW}`}>
        <Role role={WIPRO} />
        <div className="max-w-3xl lg:-mt-4">
          <Points points={WIPRO.points} />
        </div>
      </article>

      <div className={`mt-14 ${ROW}`}>
        <h3 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">Education</h3>
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">{EDUCATION}</p>
      </div>
    </Section>
  );
}
