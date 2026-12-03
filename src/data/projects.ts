export interface Project {
  name: string;
  url: string;
  text: string;
  tools: string;
}

export const projects: Project[] = [
  {
    name: "AppPlanner",
    url: "https://github.com/urielduana/AppPlanner",
    text: "To-do app with accounts, built as a Nuxt client and a NestJS API.",
    tools: "Nuxt 3, Pinia, NestJS, JWT, Prisma, SQLite",
  },
  {
    name: "PaidIt",
    url: "https://github.com/urielduana/PaidIt",
    text: "Top up money and keep a balance to spend at the businesses inside a school campus.",
    tools: "Vue 3, Inertia, Laravel, MySQL",
  },
  {
    name: "SnapSnap",
    url: "https://github.com/urielduana/SnapSnap",
    text: "Photo-sharing social app with its own API.",
    tools: "Flutter, PHP",
  },
  {
    name: "SVG-Generator",
    url: "https://github.com/urielduana/SVG-Generator",
    text: "Fills SVG templates with tabular data and turns them into PDFs.",
    tools: "Python, SVG, PDF",
  },
];
