/**
 * Site content for Ana Bindiu's tech portfolio.
 *
 * Photos: replace the files in public/images/ (see README).
 * LinkedIn: set LINKEDIN_URL below. Leave it empty until the real profile
 * URL is known — the site will not invent a slug.
 */

export const LINKEDIN_URL = "";

export const profile = {
  name: "Ana Bindiu",
  email: "anabindiu11@gmail.com",
  github: "https://github.com/anabindiu",
  copyright: "© 2026 Ana Bindiu. All rights reserved.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  badge: "Software developer · QA & automation · AI",
  title: "Thoughtful engineering, from clean interfaces to reliable systems.",
  subtitle:
    "Calgary-based developer crafting clear interfaces, reliable automated tests, and thoughtful AI work.",
  image: "/images/hero.jpg",
  imageAlt: "Calm alpine valley with meadows, forest, and distant peaks",
};

export const about = {
  title: "Software developer & builder",
  paragraphs: [
    "I'm a Calgary-based software developer with a BSc in Computer Science from the University of Calgary. I work across full-stack web and mobile apps, automated testing and QA, and AI evaluation.",
    "I like work that feels calm and intentional: readable interfaces, reliable tests, and clear technical teaching. I also organize and lead hands-on AI/ML workshops as VP of Technology at HerAI.",
  ],
};

/**
 * Portrait frames in the About section.
 * Drop in replacements at the same paths, then update the alt text so it
 * describes the real photo.
 */
export const portraits = {
  main: {
    src: "/images/portrait-main.jpg",
    alt: "Autumn yard with a brick house and falling leaves — portrait placeholder",
  },
  secondary: {
    src: "/images/portrait-secondary.jpg",
    alt: "Lamplit library chair and bookshelves — portrait placeholder",
  },
};

export const pillars = [
  {
    id: "development",
    title: "Software Development",
    body: "Building clean, maintainable web and mobile apps across C#/.NET, Blazor, TypeScript, React, Vue.js, and Flutter.",
    icon: "code" as const,
  },
  {
    id: "testing",
    title: "Testing & QA Automation",
    body: "Writing reliable automated UI, component, and integration tests with Selenium WebDriver and bUnit.",
    icon: "bug" as const,
  },
  {
    id: "ai",
    title: "AI & Tech Leadership",
    body: "Evaluating and training AI models on code and reasoning, and leading hands-on AI/ML workshops as VP of Technology at HerAI.",
    icon: "spark" as const,
  },
];

export type ExperienceItem = {
  id: string;
  organization: string;
  role: string;
  dates?: string;
  summary: string;
};

export const experience: ExperienceItem[] = [
  {
    id: "pixies",
    organization: "We The Pixies",
    role: "Volunteer Game Developer",
    dates: "Jul 2026 – Present",
    summary:
      "Contributing gameplay and UI systems to a community recreation of Pixie Hollow using TypeScript, Vue.js, and Phaser 3.",
  },
  {
    id: "laviart",
    organization: "Laviart Interiors",
    role: "Freelance Web Developer · Calgary, AB",
    dates: "Oct 2025 – Present",
    summary:
      "WordPress web development and digital customer experience.",
  },
  {
    id: "herai",
    organization: "HerAI: Women in AI/ML",
    role: "Vice President of Technology",
    dates: "Sep 2023 – Present",
    summary:
      "Organizing and leading technical AI/ML workshops for the community.",
  },
  {
    id: "marsworx",
    organization: "MARSworx",
    role: "Junior Software Developer · Calgary, AB",
    dates: "Apr 2024 – Sep 2025",
    summary:
      "Built full-stack features and cloud workflows with C#, .NET, Blazor WebAssembly, and Azure Functions. Built automated UI and component test suites using Selenium WebDriver and bUnit.",
  },
  {
    id: "wanderquest",
    organization: "Wanderquest",
    role: "Co-founder & Developer",
    dates: "2023 – 2025",
    summary:
      "Co-founded and built a cross-platform travel challenge mobile app using Flutter and Firebase.",
  },
  {
    id: "dataannotation",
    organization: "DataAnnotation",
    role: "Software Developer & AI Trainer · Freelance",
    summary:
      "Evaluated, debugged, and improved AI-generated code and technical reasoning across software engineering tasks.",
  },
];

export type ProjectItem = {
  id: string;
  name: string;
  role: string;
  dates: string;
  summary: string;
  stack: string[];
  accent: string;
};

export const projects: ProjectItem[] = [
  {
    id: "wanderquest",
    name: "Wanderquest",
    role: "Co-founder & Developer",
    dates: "2023 – 2025",
    summary:
      "A cross-platform travel challenge mobile app, co-founded and built with Flutter and Firebase.",
    stack: ["Flutter", "Firebase"],
    accent: "#3aa8e8",
  },
  {
    id: "pixies",
    name: "We The Pixies",
    role: "Volunteer Game Developer",
    dates: "Jul 2026 – Present",
    summary:
      "Gameplay and UI systems for a community recreation of Pixie Hollow, built with TypeScript, Vue.js, and Phaser 3.",
    stack: ["TypeScript", "Vue.js", "Phaser 3"],
    accent: "#7c4dff",
  },
  {
    id: "marsworx",
    name: "MARSworx",
    role: "Junior Software Developer · Calgary, AB",
    dates: "Apr 2024 – Sep 2025",
    summary:
      "Full-stack features and cloud workflows with C#, .NET, Blazor WebAssembly, and Azure Functions, plus automated UI and component tests with Selenium WebDriver and bUnit.",
    stack: [
      "C#",
      ".NET",
      "Blazor WebAssembly",
      "Azure Functions",
      "Selenium WebDriver",
      "bUnit",
    ],
    accent: "#7a3158",
  },
  {
    id: "laviart",
    name: "Laviart Interiors",
    role: "Freelance Web Developer · Calgary, AB",
    dates: "Oct 2025 – Present",
    summary:
      "WordPress web development focused on the digital customer experience.",
    stack: ["WordPress"],
    accent: "#c47a4a",
  },
];

export const skills = [
  {
    id: "languages",
    title: "Languages & Frameworks",
    icon: "code" as const,
    items:
      "C#, .NET Core, Blazor WebAssembly, TypeScript, JavaScript, React, Vue.js, Flutter, Python, Java, C/C++, HTML/CSS, Phaser 3",
  },
  {
    id: "testing",
    title: "Testing & Automation",
    icon: "bug" as const,
    items:
      "Selenium WebDriver & IDE (C#), bUnit, Automated UI Testing, Integration Testing, QA Engineering",
  },
  {
    id: "cloud",
    title: "Cloud & Tools",
    icon: "cloud" as const,
    items:
      "Azure Functions, Azure Blob Storage, Event Grid, Firebase, REST APIs, Postman, Git & GitLab, WordPress",
  },
  {
    id: "databases",
    title: "Databases & Systems",
    icon: "database" as const,
    items:
      "MySQL, Firebase Firestore, Linux, Windows 10/11, Networking (HTTP/TCP/IP/UDP)",
  },
  {
    id: "leadership",
    title: "AI & Leadership",
    icon: "spark" as const,
    items:
      "AI Model Evaluation & Training, Technical Workshops (HerAI), Agile Collaboration, UI/UX Design",
  },
];

export const contact = {
  title: "Let's Connect",
  body: "Open to junior software developer, QA/SDET, and AI trainer roles — Calgary, or remote in Canada and the US.",
};

/** Returns a real LinkedIn profile URL, or null when it has not been set. */
export function linkedInHref(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    const host = url.hostname.toLowerCase();
    const isLinkedIn = host === "linkedin.com" || host === "www.linkedin.com";
    if (url.protocol !== "https:" || !isLinkedIn) return null;
    if (!url.pathname || url.pathname === "/") return null;
    return url.toString();
  } catch {
    return null;
  }
}
