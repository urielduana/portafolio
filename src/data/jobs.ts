export interface Job {
  company: string;
  role: string;
  dates: string;
  bullets: string[];
}

export const jobs: Job[] = [
  {
    company: "SoftOil Technology",
    role: "Mid-Senior Full-Stack Developer",
    dates: "Jan 2026 – Present",
    bullets: [
      "Enterprise ERP systems with NestJS, Next.js, Django and PostgreSQL.",
      "Automated document generation and calculations, with files on AWS S3 and Docker deployments.",
      "Coordinated a development team and gathered requirements with management.",
    ],
  },
  {
    company: "Sistemas y Servicios Redurovi",
    role: "Software Developer",
    dates: "Jan 2023 – Dec 2025",
    bullets: [
      "Internal platform for quotations and order tracking with Laravel and Next.js.",
      "AWS infrastructure (EC2, S3) and Docker.",
      "Automation with Django and Python, plus IT services.",
    ],
  },
];

export interface Education {
  school: string;
  degree: string;
  dates: string;
}

export const education: Education = {
  school: "Universidad Politécnica de Querétaro",
  degree: "B.S. in Computer Systems Engineering",
  dates: "2020 – 2023",
};
