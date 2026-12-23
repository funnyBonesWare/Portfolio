import { createFileRoute, Link } from "@tanstack/react-router";
import { primaryButton, secondaryButton } from "@/components/portfolio/ui";
import { dailyProjects, projectPath } from "@/data/daily-projects";
import { AVAILABILITY, EDUCATION, ELOCITY, WIPRO } from "@/data/resume";
import { PORTRAIT_URL } from "@/lib/assets";
import { EMAIL, LINKEDIN_URL } from "@/lib/portfolio-constants";
import { aboutPageSchema, breadcrumbSchema, jsonLd, pageHead } from "@/lib/seo";

const DESCRIPTION =
  "Sahil Siddiqui is a senior frontend developer at Elocity Technologies in Bengaluru, India. Work, projects, background and how to get in touch.";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageHead({
      title: "About Sahil Siddiqui, frontend developer at Elocity",
      description: DESCRIPTION,
      path: "/about",
    }),
    scripts: [
      jsonLd(
        aboutPageSchema,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ),
    ],
  }),
  component: AboutPage,
});

/** Each answer names its subject, so it still makes sense when quoted on its own. */
const ANSWERS = [
  {
    question: "What does Sahil Siddiqui do?",
    answer: `Sahil Siddiqui leads the frontend of an EV charging platform at ${ELOCITY.company}, used by 20+ charge point operators including TotalEnergies, Adani and Toronto Hydro. The work covers real-time views over 1M+ records, AI agent interfaces and a team of 4 developers.`,
  },
  {
    question: "What does Sahil Siddiqui specialize in?",
    answer:
      "Sahil Siddiqui specializes in React and TypeScript, real-time data interfaces, frontend system design, and interfaces for AI agents that ask a person for approval before they act.",
  },
  {
    question: "Where has Sahil Siddiqui worked?",
    answer: `Sahil Siddiqui has been a ${ELOCITY.role} at ${ELOCITY.company} since January 2022. Before that, Sahil was a ${WIPRO.role} at ${WIPRO.company} in Bengaluru from October 2019 to January 2022.`,
  },
  { question: "What did Sahil Siddiqui study?", answer: EDUCATION },
  { question: "Is Sahil Siddiqui open to work?", answer: AVAILABILITY },
];

function AboutPage() {
  return (
    <>
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_15rem] lg:gap-16">
        <div>
          <h1 className="text-5xl font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-7xl">
            About Sahil Siddiqui
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">
            Sahil Siddiqui is a senior frontend developer at {ELOCITY.company}, based in Bengaluru,
            India, with 7+ years in React and TypeScript.
          </p>
        </div>
        <img
          src={PORTRAIT_URL}
          alt="Sahil Siddiqui, senior frontend developer"
          width={720}
          height={960}
          className="aspect-square w-40 rounded-2xl object-cover object-top max-lg:order-first lg:aspect-[4/5] lg:w-full"
        />
      </div>

      <div className="mt-16 border-b border-border">
        {ANSWERS.map(({ question, answer }) => (
          <section
            key={question}
            className="grid gap-x-16 gap-y-3 border-t border-border py-8 lg:grid-cols-[20rem_1fr]"
          >
            <h2 className="text-xl font-bold leading-snug tracking-[-0.02em]">{question}</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{answer}</p>
          </section>
        ))}
        <section className="grid gap-x-16 gap-y-3 border-t border-border py-8 lg:grid-cols-[20rem_1fr]">
          <h2 className="text-xl font-bold leading-snug tracking-[-0.02em]">
            What has Sahil Siddiqui built?
          </h2>
          <ul className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
            {dailyProjects.slice(0, 6).map((project) => (
              <li key={project.slug}>
                <Link
                  to={projectPath(project.slug)}
                  className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                >
                  {project.title}
                </Link>
                <span className="block">{project.summary}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <a href={`mailto:${EMAIL}`} className={primaryButton}>
          Email me
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="me noreferrer" className={secondaryButton}>
          LinkedIn
        </a>
      </div>
    </>
  );
}
