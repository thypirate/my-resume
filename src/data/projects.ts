export const github = "https://github.com/thypirate";

export interface Project {
  id: string;
  name: string;
  description: string;
  tech: string[];
  links: [string, string][];
}

export const featured = [
  {
    id: "biodiv",
    name: "Nôs Biodiv",
    question: "Why does one plant have two conservation labels?",
    description: "I built an API that links GBIF and iNaturalist observations to Cabo Verde’s laws, research and monitoring reports.",
    decision: "A decree and a research assessment serve different purposes. I keep both records in a read-only SQLite database, with a page reference for each. The checklist stays searchable when an external service is offline.",
    tech: ["FastAPI", "SQLite", "Redis", "Python"],
    links: [
      ["Find this species", "https://nosbiodiv.cv/?q=Asparagus%20squarrosus"],
      ["API docs", "https://nosbiodiv.cv/docs"],
      ["Code", github + "/biodiv-cv"],
    ],
  },
  {
    id: "dataspace",
    name: "Mini Dataspace",
    question: "Who may see where turtles nest?",
    description: "I directed the build of a small dataspace, where organisations agree on terms by machine before any data moves. It follows up my master’s thesis.",
    decision: "The connector checks the contract and its terms on every read, not only when both sides agree. Once the end date passes, the next read is refused. It can’t control copies that were already downloaded. This is a learning project based on the Dataspace Protocol, not a certified connector.",
    tech: ["Python", "FastAPI", "SQLite"],
    links: [
      ["How it works", github + "/mini-dataspace#how-it-works"],
      ["Code", github + "/mini-dataspace"],
    ],
  },
  {
    id: "recycling",
    name: "Europe Recycling",
    question: "How do two countries compare?",
    description: "My 3D globe covers 31 countries and maps the 40 largest cross-border waste flows reported for 2024.",
    decision: "The globe uses points for municipal recycling rates and arcs for shipments of all notified waste. These bars compare municipal rates on one scale. A missing rate leaves a gap and drops out of the calculation.",
    tech: ["React", "Three.js", "TypeScript"],
    links: [
      ["Explore the globe", "https://thypirate.github.io/europe-recycling/"],
      ["Eurostat data", "https://ec.europa.eu/eurostat/databrowser/view/cei_wm011/default/table?lang=en"],
      ["Code", github + "/europe-recycling"],
    ],
  },
  {
    id: "white",
    name: "Mr. White",
    question: "Who didn’t get the secret word?",
    description: "I published a VS Code game that synchronises multiplayer votes over WebSockets using Express.",
    decision: "The extension shows each player their own role. The server coordinates the room and votes. This local practice round uses a fixed set of clues so you can try the game without an account or other players.",
    tech: ["TypeScript", "React", "WebSockets", "MongoDB"],
    links: [
      ["Marketplace", "https://marketplace.visualstudio.com/items?itemName=guypirate.mr-white"],
      ["Code", github + "/vsmrwhite"],
    ],
  },
] as const satisfies readonly (Project & { question: string; decision: string })[];

export type Story = typeof featured[number];
export const systems: Project[] = [
  {
    id: "psx-ports",
    name: "PlayStation to PC",
    description: "I ported five PlayStation games to PC with PSXRecomp and shared build tools and graphics presets.",
    tech: ["C", "CMake", "PSXRecomp"],
    links: [
      ["Syphon Filter", github + "/syphon-filter-1-recomp"],
      ["Syphon Filter 2", github + "/syphon-filter-2-recomp"],
      ["Syphon Filter 3", github + "/syphon-filter-3-recomp"],
      ["Porsche Challenge", github + "/porsche-challenge-recomp"],
      ["Circuit Breakers", github + "/circuit-breakers-recomp"],
      ["Shared tools", github + "/psx-port-common"],
    ],
  },
  {
    id: "psx-skills",
    name: "PSX Recomp Skills",
    description: "I documented the porting workflow in three agent skills and wrote Python tools to test builds.",
    tech: ["Python", "Agent Skills", "GitHub Actions"],
    links: [["Code", github + "/psx-recomp-skills"], ["Evaluations", github + "/psx-recomp-skills/blob/main/EVALS.md"]],
  },
];

export const more: Project[] = [
  {
    id: "resume",
    name: "Interactive résumé",
    description: "I built a browser game that shares its content with the HTML and PDF versions of my CV.",
    tech: ["React", "PixiJS", "TypeScript", "Zustand"],
    links: [["Explore", "https://thypirate.github.io/my-resume/"], ["Code", github + "/my-resume"]],
  },
  {
    id: "simple-rag",
    name: "Simple RAG",
    description: "I prototyped retrieval-augmented generation in Python using LangChain and OpenAI.",
    tech: ["Python", "LangChain", "Jupyter"],
    links: [["Code", github + "/simple-rag"]],
  },
  {
    id: "clusters",
    name: "Red Clusters Detector",
    description: "A Python tool for finding clusters of red pixels in images.",
    tech: ["Python", "OpenCV", "NumPy"],
    links: [["Code", github + "/red-clusters-detector"]],
  },
];
export const projects: Project[] = [...featured, ...systems, ...more];
