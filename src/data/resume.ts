// Every claim on the site comes from the resume. Text wrapped in **double asterisks** is highlighted.

export const HEADLINE = "Frontend for real-time data and AI agents.";

export const PAGE_TITLE = "Sahil Siddiqui | Senior Frontend Developer in Bengaluru";

export const SKILL_NAMES = () => SKILLS.flatMap((group) => group.items);

/** Shown in search results, which cut off after about 155 characters. */
export const SEARCH_DESCRIPTION =
  "Senior frontend developer in Bengaluru with 7+ years in React and TypeScript. Real-time data UIs, frontend system design and AI agent interfaces.";

export const SUMMARY =
  "Senior frontend developer with 7+ years in React and TypeScript. Real-time data UIs, frontend system design and AI agent interfaces. Leads the frontend of the EV charging platform at Elocity Technologies, used by 20+ charge point operators. Bengaluru, India.";

// Follows "I'm Sahil Siddiqui, " on the cover.
export const INTRO =
  "a senior frontend developer with 7+ years in React and TypeScript. I specialize in real-time data UIs, frontend system design and AI agent interfaces, and at Elocity Technologies I lead the frontend of an EV charging platform used by 20+ charge point operators.";

export const AVAILABILITY = "Open to senior and staff roles, remote. 2 months' notice.";

export const FIGURES = [
  { value: "7+", label: "years in React and TypeScript" },
  { value: "20+", label: "charge point operators" },
  { value: "1M+", label: "records in real-time views" },
  { value: "4", label: "developers on the team I lead" },
];

export const ELOCITY = {
  company: "Elocity Technologies",
  role: "Senior Frontend Developer",
  period: "Jan 2022 to present",
  location: "Bengaluru (Remote)",
  groups: [
    {
      title: "Real-time platform",
      summary: "I led the frontend architecture of the EV charging platform.",
      points: [
        "Built for **20+ charge point operators**, including TotalEnergies, Adani and Toronto Hydro, with **30+ reusable TypeScript components**.",
        "Real-time AG Grid and Chart.js views over **1M+ records**, using the server-side row model.",
        "WebSocket updates are buffered per animation frame and patched row by row, instead of full re-renders.",
      ],
    },
    {
      title: "AI and agents",
      summary: "I build agent interfaces and run the team's AI-driven engineering workflow.",
      points: [
        "End-to-end agent workflow (Claude, Kimi, Cursor, CodeRabbit) for Jira automation, features, test automation, bug fixes and MR reviews. Engineers review every AI-generated MR.",
        "Debugging time **down 30%**, feature delivery **up 40%**.",
        "Agent interfaces with the Vercel AI SDK: streamed responses, multi-step tool calling and human approval before any write action.",
        "MCP servers and tools that expose platform data and actions, with typed schemas and scoped permissions.",
      ],
    },
    {
      title: "Speed, quality and team",
      summary: "I keep the product fast and accessible, and help the team ship with fewer bugs.",
      points: [
        "Builds **3x faster** and bundle **10MB smaller** through code splitting and React profiling.",
        "**100% WCAG 2.1** compliance.",
        "Lead **4 developers** across time zones and mentor 2.",
        "Introduced React Testing Library and Vitest: **50% fewer** production bugs and **30% faster** releases.",
      ],
    },
  ],
};

export const WIPRO = {
  company: "Wipro",
  role: "Project Engineer",
  period: "Oct 2019 to Jan 2022",
  location: "Bengaluru",
  points: [
    "Migrated a Fortune 500 pharma client's .NET app to React: load time **3.5s to 2.8s**, bug rates **down 20%**.",
    "Integrated REST APIs: **100+ production issues** resolved, user-reported errors **down 40%**.",
  ],
};

export const AI_PROJECTS = [
  {
    title: "Agentic RAG Document Assistant",
    summary:
      "Retrieves from a vector database, re-queries when needed and streams cited answers to a React chat UI.",
    tools: "TypeScript, LangChain.js, LangGraph.js, Vector DB, OpenAI",
  },
  {
    title: "Human Approval Agent",
    summary:
      "Multi-step agent that pauses for human approval before tool calls, with resumable state and structured outputs.",
    tools: "TypeScript, LangGraph.js, Gemini",
  },
  {
    title: "Web Search Agent",
    summary:
      "Full-stack agent (React and Node.js) that searches the web and returns structured, summarised answers.",
    tools: "TypeScript, LangChain.js, tool calling",
  },
];

export const SKILLS = [
  {
    title: "Frontend",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React.js",
      "Redux",
      "HTML/CSS",
      "Tailwind CSS",
      "Material UI",
      "shadcn/ui",
      "AG Grid",
      "Chart.js",
    ],
  },
  {
    title: "AI and agents",
    items: [
      "Agent orchestration",
      "LangChain.js",
      "LangGraph.js",
      "RAG",
      "Vector databases",
      "MCP",
      "OpenAI and Gemini APIs",
      "Tool calling",
      "Structured outputs",
      "Vercel AI SDK",
      "Claude",
      "Kimi",
      "Cursor",
      "CodeRabbit",
    ],
  },
  {
    title: "System design and performance",
    items: [
      "Frontend system design",
      "REST",
      "GraphQL",
      "WebSockets",
      "SSE",
      "Caching and service workers",
      "Frontend security (XSS, CSRF, CSP, CORS)",
      "Code splitting",
      "React profiling",
      "WCAG 2.1",
      "Vite",
      "Webpack",
    ],
  },
  {
    title: "Testing and delivery",
    items: [
      "React Testing Library",
      "Vitest",
      "Jest",
      "AWS (S3, CloudFront, Lambda)",
      "GitHub Actions",
      "GitLab CI",
      "Git",
    ],
  },
];

export const EDUCATION =
  "Bachelor of Engineering in Computer Technology, Rashtrasant Tukadoji Maharaj Nagpur University, 2015 to 2019.";
