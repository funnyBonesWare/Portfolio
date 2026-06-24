export type Project = {
  name: string;
  display: string;
  url: string;
  language: string;
  description: string;
};

export const featuredProjects: Project[] = [
  {
    name: "Bakery",
    display: "Bakery",
    url: "https://github.com/funnyBonesWare/Bakery",
    language: "TypeScript",
    description:
      "A TypeScript bakery storefront experiment — product listing, cart state, and clean component composition.",
  },
  {
    name: "tictaktoe",
    display: "Tic Tac Toe",
    url: "https://github.com/funnyBonesWare/tictaktoe",
    language: "TypeScript",
    description:
      "A TypeScript take on the classic — turn handling, win-state detection, and minimalist UI.",
  },
];

export const demoProjects: Project[] = [
  {
    name: "WebSocketCPMSDeck",
    display: "WebSocket CPMS Deck",
    url: "https://github.com/funnyBonesWare/WebSocketCPMSDeck",
    language: "TypeScript",
    description: "Slides exploring WebSocket flows in EV CPMS systems.",
  },
  {
    name: "Browser-Storage",
    display: "Browser Storage",
    url: "https://github.com/funnyBonesWare/Browser-Storage",
    language: "JavaScript",
    description: "localStorage, sessionStorage, IndexedDB sandbox.",
  },
  {
    name: "SortingAlgo",
    display: "Sorting Algorithms",
    url: "https://github.com/funnyBonesWare/SortingAlgo",
    language: "JavaScript",
    description: "Classic sorting algorithms implemented and visualised.",
  },
  {
    name: "starPatterns",
    display: "Star Patterns",
    url: "https://github.com/funnyBonesWare/starPatterns",
    language: "JavaScript",
    description: "Loop / pattern exercises in plain JS.",
  },
  {
    name: "cssDemo",
    display: "CSS Demo",
    url: "https://github.com/funnyBonesWare/cssDemo",
    language: "HTML",
    description: "Layout, flex, and grid experiments.",
  },
  {
    name: "draklightmode",
    display: "Dark / Light Mode",
    url: "https://github.com/funnyBonesWare/draklightmode",
    language: "CSS",
    description: "Theme toggle prototype, built on StackBlitz.",
  },
  {
    name: "Leetcode",
    display: "Leetcode",
    url: "https://github.com/funnyBonesWare/Leetcode",
    language: "JavaScript",
    description: "Ongoing DSA practice log.",
  },
];
