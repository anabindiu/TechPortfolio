/**
 * Site content for Ana Bindiu's tech portfolio.
 *
 * Photos: replace the files in public/images/ (see README).
 * LinkedIn: set LINKEDIN_URL below. Leave it empty until the real profile
 * URL is known — the site will not invent a slug.
 *
 * Substack: SUBSTACK_URL is Ana's publication. Change it only if the
 * publication address changes.
 */

export const LINKEDIN_URL = "";

/** Ana's Substack publication. */
export const SUBSTACK_URL = "https://anabindiu.substack.com";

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
  { id: "articles", label: "Articles" },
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

export type Persona = {
  id: string;
  shortLabel: string;
  badge: string;
  title: string;
  paragraphs: string[];
  tags: string[];
  /** Playful quest chips. Only the "leveling up" persona uses these. */
  quests?: string[];
  tagCaption?: string;
  cta: { label: string; href: string };
  image: string;
  alt: string;
  /** Soft full-bleed wash behind the switcher. */
  band: string;
  /** Deeper tone for text and buttons. Must stay readable on white. */
  accentDeep: string;
  /** Pale chip background. */
  accentSoft: string;
};

export const personas: Persona[] = [
  {
    id: "engineer",
    shortLabel: "Engineer",
    badge: "01 / 04 · Software Engineer",
    title: "Software Engineer",
    paragraphs: [
      "I like building software that feels clear in the hands and sensible to change later. Clean interfaces, readable code, and the quiet systems underneath.",
      "At MARSworx I built full-stack features and cloud workflows with C#, .NET, Blazor WebAssembly, and Azure Functions. I co-founded Wanderquest, a travel challenge app in Flutter and Firebase, contribute gameplay and UI to We The Pixies with TypeScript, Vue.js, and Phaser 3, and build WordPress experiences for Laviart Interiors.",
    ],
    tags: ["C#", ".NET", "Blazor", "Azure Functions", "Flutter", "Vue.js", "Phaser 3", "WordPress"],
    cta: { label: "See projects", href: "#projects" },
    image: "/images/personas/persona-software-engineer.jpg",
    alt: "Illustrated Ana as a software engineer, in a plum sweater with a laptop and a mug of coffee",
    band: "#f3eef8",
    accentDeep: "#5c3d78",
    accentSoft: "#f4eaf8",
  },
  {
    id: "tester",
    shortLabel: "QA",
    badge: "02 / 04 · QA & Test Engineer",
    title: "QA & Test Engineer",
    paragraphs: [
      "I like catching the odd path before anyone using the product has to. A good test is how careful work stays careful.",
      "At MARSworx I wrote automated UI, component, and integration tests with Selenium WebDriver in C# and bUnit, and I use Postman when I'm checking APIs.",
    ],
    tags: ["Selenium WebDriver", "bUnit", "Postman", "UI testing", "Integration testing"],
    cta: { label: "See experience", href: "#experience" },
    image: "/images/personas/persona-tester.jpg",
    alt: "Illustrated Ana as a QA engineer, with glasses, a magnifying glass, and a checklist",
    band: "#fbf3ec",
    accentDeep: "#8a4b2e",
    accentSoft: "#f8efe6",
  },
  {
    id: "trainer",
    shortLabel: "AI Lead",
    badge: "03 / 04 · AI Trainer & Community Lead",
    title: "AI Trainer & Community Lead",
    paragraphs: [
      "I like reading what a model wrote and asking whether the reasoning actually holds. Teaching feels like the same instinct, just out loud.",
      "With DataAnnotation I evaluate, debug, and improve AI-generated code and technical reasoning. As Vice President of Technology at HerAI: Women in AI/ML, I organize and lead hands-on AI/ML workshops.",
    ],
    tags: ["AI evaluation", "DataAnnotation", "HerAI", "Workshops"],
    cta: { label: "See experience", href: "#experience" },
    image: "/images/personas/persona-ai-trainer.jpg",
    alt: "Illustrated Ana as an AI trainer, in a rose blazer with a tablet and a glowing network",
    band: "#f8eef4",
    accentDeep: "#7a3158",
    accentSoft: "#f8e8f0",
  },
  {
    id: "leveling",
    shortLabel: "Next Level",
    badge: "04 / 04 · Currently Leveling Up",
    title: "Next Level",
    paragraphs: [
      "This card is the quest log. I'm not finished with these paths. I'm excited to grow into them.",
      "Cybersecurity, so the systems I touch stay safe. DevOps, so cloud pipelines do the careful work on their own. AI engineering, so intelligent systems are built end to end, not only reviewed after the fact.",
    ],
    quests: ["Quest", "Leveling Up"],
    tagCaption: "Unlocking next",
    tags: ["Cybersecurity", "DevOps", "AI Engineering"],
    cta: { label: "Get in touch", href: "#contact" },
    image: "/images/personas/persona-leveling-up.jpg",
    alt: "Illustrated Ana in a futuristic jacket, surrounded by lock, cloud, and AI icons",
    band: "#eef3f8",
    accentDeep: "#1f5f86",
    accentSoft: "#e7f1f8",
  },
];

export type Mission = {
  id: string;
  personaId: string;
  prompt: string;
  highlight: string;
  hints: Record<string, string>;
};

/** Four rounds, in play order. The correct outfit is `personaId`. */
export const missions: Mission[] = [
  {
    id: "qa-friday",
    personaId: "tester",
    prompt:
      "A Blazor UI checkout flow is throwing flaky bugs right before a Friday release — who do you send in?",
    highlight:
      "At MARSworx, Ana built automated UI and component test suites with Selenium WebDriver and bUnit.",
    hints: {
      engineer: "I could stare at it over coffee, or try my QA detective coat!",
      trainer: "I can sharpen a model later. This Friday flake wants the magnifying glass.",
      leveling: "Love a bonus quest, but this flaky checkout wants the detective coat first.",
    },
  },
  {
    id: "ship-app",
    personaId: "engineer",
    prompt:
      "The team needs a full-stack web or cross-platform travel app shipped cleanly from UI to database!",
    highlight:
      "At MARSworx she built full-stack features with C#, .NET, and Blazor. She co-founded Wanderquest in Flutter and Firebase, and contributes to We The Pixies with TypeScript, Vue.js, and Phaser 3.",
    hints: {
      tester: "I can test it once it exists. This one wants the laptop-and-coffee builder.",
      trainer: "The workshop can wait. Send the full-stack sweater.",
      leveling: "Future-me loves a pipeline. Today this wants the engineer with the laptop.",
    },
  },
  {
    id: "ai-workshop",
    personaId: "trainer",
    prompt:
      "An LLM keeps generating buggy code and needs sharper reasoning — plus a community wants a hands-on AI workshop!",
    highlight:
      "With DataAnnotation, Ana evaluates, debugs, and improves AI-generated code and reasoning. As VP of Technology at HerAI: Women in AI/ML, she leads hands-on AI/ML workshops.",
    hints: {
      engineer: "I can build the app. The model and the workshop want the rose blazer.",
      tester: "I'd file the bug. Teaching the model wants the AI lead.",
      leveling: "End-to-end AI is the bonus path. This round wants the workshop lead.",
    },
  },
  {
    id: "bonus-quest",
    personaId: "leveling",
    prompt:
      "Bonus Quest: Lock down cloud security, automate CI/CD pipelines, and build end-to-end AI systems!",
    highlight:
      "This is the leveling-up card: cybersecurity, DevOps, and AI engineering. Paths she is excited to grow into next, still in progress on purpose.",
    hints: {
      engineer: "I ship the app. The bonus quest wants the jacket with the lock and the cloud.",
      tester: "I hunt flakes. This bonus quest wants the futuristic coat.",
      trainer: "I lead the workshop. The bonus quest is the leveling-up jacket.",
    },
  },
];

export const contact = {
  title: "Let's Connect",
  body: "Open to junior software developer, QA/SDET, and AI trainer roles — Calgary, or remote in Canada and the US.",
};

/** Returns a real Substack URL, or null when it has not been set. */
export function substackHref(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    const host = url.hostname.toLowerCase();
    const isSubstack =
      host === "substack.com" || host === "www.substack.com" || host.endsWith(".substack.com");
    if (url.protocol !== "https:" || !isSubstack) return null;
    return trimmed;
  } catch {
    return null;
  }
}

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
