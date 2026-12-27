export interface Experience {
  company: string;
  role: string;
  location?: string;
  period: string;
  highlights: string[];
  tech: string[];
}

export const experience: Experience[] = [
  {
    company: "NiW IT Services and Consulting",
    role: "Lead Developer / Full-Stack Developer",
    location: "Vila Nova de Gaia, Porto, Portugal",
    period: "2023 – 2026",
    highlights: [
      "Reviewed and implemented architecture changes for Ficha de Gestão 2.0, an automotive configurator at NiW IT, part of the Salvador Caetano Group. The system uses Nuxt 3, a NestJS API gateway and a Spring Boot backend.",
      "Built websites for international clients including BYD and maintained legacy applications.",
      "Supervised an intern and onboarded new developers.",
    ],
    tech: [
      "Nuxt 2 and 3", "Vue 2 and 3", "NestJS", "Node.js", "TypeScript", "JavaScript",
      "PHP", "WordPress", "HTML", "Sass", "Tailwind CSS", "REST APIs", "SQL",
      "NoSQL", "MongoDB", "SQL Server", "GitLab", "GitHub",
    ],
  },
  {
    company: "JamHUB Solutions",
    role: "Full-Stack Developer",
    location: "Lisbon, Portugal (remote)",
    period: "2021 – 2022",
    highlights: [
      "Served as the primary React developer and migrated several projects from vanilla JavaScript to TypeScript and React.",
      "Contributed to INEM’s CAPIC application for managing incidents and records.",
      "Helped build a CMS for the Polytechnic Institute of Santarém and an online services portal for Mafra Municipal Council.",
    ],
    tech: [
      "React", "TypeScript", "JavaScript", "Java", "Spring Boot", "JSP", "MySQL",
      "SQL", "REST APIs", "HTML", "CSS", "jQuery", "Gulp", "GitLab",
    ],
  },
  {
    company: "Unitel T+",
    role: "Information Systems Assistant",
    location: "Praia, Cabo Verde",
    period: "2018 – 2019",
    highlights: [
      "Wrote test plans and automated test cases for an in-house CRM used nationwide.",
      "Performed manual functional, regression, security and stress tests.",
    ],
    tech: [
      "C#", ".NET", "ASP.NET", "Selenium", "SpecFlow", "Node.js", "Gulp",
      "GitHub", "Oracle Database", "SQL Server", "HTML", "CSS",
    ],
  },
  {
    company: "Prime Consulting",
    role: "Intern",
    location: "Praia, Cabo Verde",
    period: "2016 – 2017",
    highlights: ["Built hotel websites and maintained their page layouts."],
    tech: ["HTML", "CSS", "jQuery", "Gulp", "CoffeeScript", "Bootstrap 3", "PHP"],
  },
  {
    company: "Freelance",
    role: "Software Developer",
    period: "2015 – 2023",
    highlights: [
      "Built and maintained a back-office CMS for the Order of Engineers of Cabo Verde and an independent news website using PHP, JavaScript, Drupal and Joomla.",
      "Built an Electron desktop app for an automotive workshop, using SQLite to store employee hours and manage jobs locally.",
      "Developed an esports event platform with an admin interface and a website for a children’s swimming pool park.",
      "Prototyped an Android e-commerce app with React Native.",
      "Administered Linux servers, Nginx, Apache and MySQL. Managed requirements, deployment, troubleshooting and ongoing client support independently.",
    ],
    tech: [
      "PHP", "JavaScript", "HTML", "CSS", "jQuery", "Electron", "React Native",
      "SQLite", "MySQL", "Drupal", "Joomla", "Linux", "Nginx", "Apache", "Gulp",
      "CoffeeScript", "Bootstrap", "Foundation",
    ],
  },
];
