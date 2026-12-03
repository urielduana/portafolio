export interface Layer {
  name: string;
  tools: string;
  text: string;
  cols: string;
  rows: string;
  cells: string[];
}

export const layers: Layer[] = [
  {
    name: "Interface",
    tools: "Next.js, Vue/Nuxt, React Native, Tailwind",
    text: "Web and mobile screens that people use all day.",
    cols: "1fr 1fr",
    rows: "24px 1fr 1fr",
    cells: ["1 / 3", "1", "2", "1 / 3"],
  },
  {
    name: "API",
    tools: "NestJS, Django, Laravel, TypeScript",
    text: "Typed services and the business rules behind every screen.",
    cols: "1fr 1fr 1fr",
    rows: "repeat(4, 1fr)",
    cells: ["1 / 3", "2 / 4", "1 / 2", "2 / 4"],
  },
  {
    name: "Data",
    tools: "PostgreSQL, Prisma, MySQL",
    text: "Relational models that keep operations consistent.",
    cols: "repeat(3, 1fr)",
    rows: "repeat(4, 1fr)",
    cells: [
      "1",
      "2",
      "3",
      "1",
      "2",
      "3",
      "1",
      "2",
      "3",
      "1",
      "2",
      "3",
    ],
  },
  {
    name: "Delivery",
    tools: "Docker, AWS EC2 and S3, GitHub Actions",
    text: "Containers and cloud infrastructure that get it into production.",
    cols: "1fr 1fr",
    rows: "1fr 1fr",
    cells: ["1", "2", "1", "2"],
  },
];
