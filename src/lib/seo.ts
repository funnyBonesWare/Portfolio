import { projectImage, projectPath, TYPE_LABEL, type DailyProject } from "@/data/daily-projects";
import { AI_PROJECTS, EDUCATION, ELOCITY, SKILL_NAMES, SUMMARY } from "@/data/resume";
import { PORTRAIT_URL, SOCIAL_IMAGE } from "./assets";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, MEDIUM_URL, SITE_URL } from "./portfolio-constants";

export const SITE_NAME = "Sahil Siddiqui";
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const absolute = (path: string) => `${SITE_URL}${path}`;

/** Title, description, canonical address and share tags for one page. */
export function pageHead({
  title,
  description,
  path,
  image = SOCIAL_IMAGE,
  imageAlt = "Sahil Siddiqui, senior frontend developer",
  imageHeight = 630,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  imageHeight?: number;
}) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absolute(path) },
      { property: "og:image", content: absolute(image) },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: String(imageHeight) },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: absolute(image) },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: absolute(path) }],
  };
}

/** Structured data. "<" is escaped so text can never close the script tag. */
export const jsonLd = (...graph: object[]) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
    /</g,
    "\\u003c",
  ),
});

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  jobTitle: "Senior Frontend Developer",
  description: SUMMARY,
  // Several people share this name, so say which one this is.
  disambiguatingDescription: `Senior frontend developer at ${ELOCITY.company}, Bengaluru, India`,
  url: absolute("/"),
  image: absolute(PORTRAIT_URL),
  email: `mailto:${EMAIL}`,
  worksFor: { "@type": "Organization", name: ELOCITY.company },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Rashtrasant Tukadoji Maharaj Nagpur University",
  },
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  sameAs: [GITHUB_URL, LINKEDIN_URL, MEDIUM_URL],
  knowsAbout: SKILL_NAMES(),
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: absolute("/"),
  description: SUMMARY,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export const profilePageSchema = {
  "@type": "ProfilePage",
  url: absolute("/"),
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
};

export const aboutPageSchema = {
  "@type": "AboutPage",
  url: absolute("/about"),
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
};

export const projectListSchema = (projects: DailyProject[]) => ({
  "@type": "ItemList",
  name: "Projects by Sahil Siddiqui",
  numberOfItems: projects.length,
  itemListElement: projects.map((project, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: project.title,
    url: absolute(projectPath(project.slug)),
  })),
});

export const projectSchema = (project: DailyProject) => ({
  "@type": "WebApplication",
  name: project.title,
  description: project.description,
  url: project.demo,
  mainEntityOfPage: absolute(projectPath(project.slug)),
  image: absolute(projectImage(project.slug)),
  datePublished: project.date,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: project.highlights,
  keywords: project.tags.join(", "),
  sameAs: project.repo,
  author: { "@id": PERSON_ID },
});

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absolute(path),
  })),
});

/** The site in plain Markdown, for AI assistants that look for /llms.txt. */
export function llmsText(projects: DailyProject[]) {
  const projectLines = projects.map(
    (p) =>
      `- [${p.title}](${absolute(projectPath(p.slug))}): ${TYPE_LABEL[p.type]}, ${p.date}. ${p.description} Open it at ${p.demo}. Code at ${p.repo}.`,
  );
  const workLines = ELOCITY.groups.flatMap((group) => [
    `- ${group.title}: ${group.summary}`,
    ...group.points.map((point) => `  - ${point.replaceAll("**", "")}`),
  ]);
  return `# Sahil Siddiqui, Senior Frontend Developer

> ${SUMMARY}

## Projects

${projectLines.join("\n")}

## Work

${ELOCITY.role} at ${ELOCITY.company}, ${ELOCITY.period}.

${workLines.join("\n")}

## AI agents built

${AI_PROJECTS.map((p) => `- ${p.title}: ${p.summary} Built with ${p.tools}.`).join("\n")}

## Skills

${SKILL_NAMES().join(", ")}.

## Education

${EDUCATION}

## Pages

- [Home](${absolute("/")})
- [About Sahil Siddiqui](${absolute("/about")})
- [All projects](${absolute("/projects")})
- [Senior frontend interview guide](${absolute("/blog/senior-frontend-interview-guide")})
- [Articles on Medium](${MEDIUM_URL})

## Contact

- Email: ${EMAIL}
- LinkedIn: ${LINKEDIN_URL}
- GitHub: ${GITHUB_URL}
`;
}
