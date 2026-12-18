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

export const LINKEDIN_URL = "https://www.linkedin.com/in/ana-bindiu-073659212/";

/** Ana's Substack publication. */
export const SUBSTACK_URL = "https://anabindiu.substack.com";

/**
 * FormSubmit endpoint for “suggest what I should write next.”
 * Posts go to Ana’s email. It must stay an https URL.
 */
export const ARTICLE_NOTE_ENDPOINT = "https://formsubmit.co/ajax/anabindiu11@gmail.com";

export function articleNoteEndpoint(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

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
  { id: "articles", label: "Articles" },
  { id: "hobbies", label: "Hobbies" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  badge: "SOFTWARE ENGINEER · QA AUTOMATION · AI",
  title: "A creative mind with a love for technology.",
  subtitle:
    "A Calgary-based software engineer with experience in full-stack development, automated testing and AI training, and a growing interest in cybersecurity and emerging technologies.",
  image: "/images/hero.jpg",
  imageAlt: "Calm alpine valley with meadows, forest, and distant peaks",
};

export const about = {
  title: "Programmer & builder",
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
    alt: "Ana at the Hungarian Parliament building in Budapest, wearing a white dress",
  },
  secondary: {
    src: "/images/portrait-secondary.webp",
    alt: "Ana at her coding desk, wearing a denim vest over a white lace top",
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
  summary?: string;
  /** Short grounded points. Use these when a role reads better as a list. */
  points?: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "dataannotation",
    organization: "DataAnnotation",
    role: "AI Trainer — Coding & Technical Evaluation · Remote",
    dates: "Jul 2026 – 12/2026",
    points: [
      "Assess technical accuracy and reliability of AI-generated code and troubleshooting guidance.",
      "Develop and validate technical tasks involving Python, debugging, command-line tools, and testing.",
      "Analyze complex model outputs to uncover logical flaws and document recommendations for improvement.",
      "Maintain rigorous quality standards across AI training projects with detailed evaluation frameworks.",
    ],
  },
  {
    id: "laviart",
    organization: "Laviart Interiors",
    role: "Web Developer & Customer Experience Lead · Calgary, AB",
    dates: "Oct 2025 – Present",
    points: [
      "Design and develop company website using WordPress with improved navigation and UX.",
      "Customize themes and layouts for responsive desktop and mobile experiences.",
      "Collaborate with clients to gather requirements and translate them into functional features.",
      "Manage website updates, content integration, and digital presence for client engagement.",
    ],
  },
  {
    id: "marsworx",
    organization: "MARSworx",
    role: "Junior Software Developer · Calgary, AB",
    dates: "Apr 2024 – Sep 2025",
    points: [
      "Increased automated test coverage by 40% and reduced manual testing by 60% using Selenium WebDriver and bUnit.",
      "Designed and deployed automated PDF reporting system using QuestPDF, Azure Functions, and Azure Blob Storage.",
      "Implemented event-driven workflows using Azure Event Grid and Queue Trigger integrations.",
      "Collaborated within seven-member Agile development team to deliver reliable product features.",
    ],
  },
  {
    id: "nobal",
    organization: "NOBAL Technologies Inc.",
    role: "Software Developer · Calgary, AB",
    dates: "Sep 2022 – 12/2022",
    points: [
      "Developed smart mirror applications for retail and hospitality clients using Qt and C++.",
      "Improved software reliability through testing, diagnostics, and resolution of critical bugs.",
      "Collaborated with front-end, back-end, and IT teams to deliver features on schedule.",
      "Addressed client feedback and implemented improvements to overall user experience.",
    ],
  },
  {
    id: "research",
    organization: "University of Calgary",
    role: "Research Assistant · Calgary, AB",
    dates: "May 2022 – Aug 2022",
    points: [
      "Analyzed Atari 2600 game instruction sets for AI system development.",
      "Applied reverse-engineering techniques to over 1,000 binary code sequences.",
      "Collected, documented, and analyzed experimental data for academic research.",
    ],
  },
  {
    id: "pixies",
    organization: "We The Pixies",
    role: "Game Developer · Remote",
    dates: "Jul 2026 – Present",
    points: [
      "Contribute to community-led recreation of Disney's Pixie Hollow online game.",
      "Develop water-themed minigames using TypeScript, HTML5, Vue.js, Phaser 3, and Java.",
      "Review codebase, debug gameplay issues, and collaborate through GitLab.",
      "Participate in feature planning, code reviews, testing, and documentation.",
    ],
  },
  {
    id: "herai",
    organization: "HerAI: Women in AI/ML",
    role: "Vice President of Technology",
    dates: "Sep 2023 – Present",
    points: [
      "Lead technology initiatives and facilitate AI/ML workshops for 50+ community members.",
      "Evaluate technologies for AI projects and research emerging industry tools and trends.",
      "Develop technical learning materials and documentation for workshops.",
      "Support development and maintenance of HerAI's digital platforms.",
    ],
  },
];

export const skills = [
  {
    id: "languages",
    title: "Languages & Frameworks",
    icon: "code" as const,
    items:
      "Python, Java, C, C++, C#, JavaScript, TypeScript, HTML, CSS, .NET, React, Blazor WebAssembly, Flutter, Vue.js, Phaser 3, Firebase",
  },
  {
    id: "testing",
    title: "Testing & Automation",
    icon: "bug" as const,
    items:
      "Selenium IDE, Selenium WebDriver, xUnit, bUnit, Moq, Postman, Automated UI Testing, Integration Testing",
  },
  {
    id: "web",
    title: "Web & API Development",
    icon: "code" as const,
    items:
      "REST APIs, HTTP, TCP/IP, UDP, Responsive Web Development, WordPress",
  },
  {
    id: "cloud",
    title: "Cloud & Developer Tools",
    icon: "cloud" as const,
    items:
      "Azure Functions, Azure Blob Storage, Azure Event Grid, Git, GitLab, QuestPDF, Firebase, DynamoDB",
  },
  {
    id: "databases",
    title: "Databases & Systems",
    icon: "database" as const,
    items:
      "MySQL, DynamoDB, Firebase, Linux, Windows 10/11",
  },
  {
    id: "software",
    title: "Software Engineering",
    icon: "spark" as const,
    items:
      "Data Structures and Algorithms, Object-Oriented Programming, Agile Development, Software Testing, AI Model Evaluation & Training",
  },
  {
    id: "languages-spoken",
    title: "Languages",
    icon: "code" as const,
    items:
      "Fluent in English and Romanian",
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
    badge: "01 / 05 · Software Engineer",
    title: "Software Engineer",
    paragraphs: [
      "I've always loved the idea of being able to take something I've imagined and turn it into something people can actually use. That's one of the things that drew me to software engineering.",
      "At MARSworx, I worked on full-stack development and cloud-based solutions using C#, .NET, Blazor WebAssembly and Azure Functions. I also co-founded WanderQuest, a gamified travel application, where I helped lead development using Flutter and Firebase. Currently, I contribute to We The Pixies as a volunteer game developer using TypeScript, Vue.js and Phaser 3, alongside developing WordPress websites for Laviart Interiors.",
    ],
    tags: ["C#", ".NET", "Blazor", "Azure Functions", "Flutter", "Firebase", "TypeScript", "Vue.js", "Phaser 3", "WordPress"],
    cta: { label: "See projects", href: "/projects" },
    image: "/images/personas/persona-software-engineer.jpg",
    alt: "Illustrated Ana as a software engineer, in a plum sweater with a laptop and a mug of coffee",
    band: "#f3eef8",
    accentDeep: "#5c3d78",
    accentSoft: "#f4eaf8",
  },
  {
    id: "tester",
    shortLabel: "QA",
    badge: "02 / 05 · QUALITY ASSURANCE",
    title: "QA Automation Engineer",
    paragraphs: [
      "I've always been someone who asks, \"But what happens if…?\" I enjoy looking at software from different perspectives, exploring unexpected scenarios and finding problems that might otherwise go unnoticed.",
      "At MARSworx, I developed automated UI, component and integration tests using Selenium WebDriver, C#, bUnit and xUnit. I also have experience testing APIs with Postman, identifying bugs and investigating their underlying causes. One of the things I particularly enjoy about test automation is being able to combine programming with problem-solving while improving the reliability of a product.",
    ],
    tags: ["Selenium WebDriver", "C#", "bUnit", "xUnit", "Postman", "API Testing", "UI Testing", "Integration Testing"],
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
    badge: "03 / 05 · ARTIFICIAL INTELLIGENCE",
    title: "AI Trainer & Community Lead",
    paragraphs: [
      "I've always been fascinated by the idea of teaching machines how to think. Working in artificial intelligence has made me even more curious about human reasoning, the limitations of technology and the responsibility that comes with developing it.",
      "Through DataAnnotation, I evaluated and improved large language model (LLM) responses, assessed their accuracy and reasoning, debugged AI-generated code and provided structured feedback to improve model performance. As Vice President of Technology at HerAI: Women in AI/ML, I organize and lead hands-on AI and machine learning workshops, helping make these fields more accessible to women interested in technology.",
    ],
    tags: ["LLM Evaluation", "AI Training", "Python", "Code Review", "Data Annotation", "Technical Leadership", "AI/ML Workshops"],
    cta: { label: "See experience", href: "#experience" },
    image: "/images/personas/persona-ai-trainer.jpg",
    alt: "Illustrated Ana as an AI trainer, in a rose blazer with a tablet and a glowing network",
    band: "#f8eef4",
    accentDeep: "#7a3158",
    accentSoft: "#f8e8f0",
  },
  {
    id: "researcher",
    shortLabel: "Researcher",
    badge: "04 / 05 · Researcher & Writer",
    title: "Researcher & Writer",
    paragraphs: [
      "I've always been a very curious person. One question often leads me to another, and before I know it, I've spent hours researching something I initially knew very little about.",
      "As a Research Assistant at the University of Calgary, I worked alongside a professor to reverse-engineer Atari 2600 games, exploring how early video games were programmed and how their underlying systems worked. I also explored the intersection of machine learning and healthcare through the Knee MRI Abnormality Detection Hackathon, working with medical imaging data, data augmentation and label analysis. Outside of research, I enjoy writing about technology from a more philosophical perspective, exploring artificial intelligence, human consciousness, ethics and what technological advancements mean for our future.",
    ],
    tags: ["Reverse Engineering", "Machine Learning", "Medical Imaging", "Data Analysis", "Technical Writing", "AI Ethics"],
    cta: { label: "Read the writing", href: "/articles" },
    image: "/images/personas/persona-researcher.jpg",
    alt: "Illustrated Ana as a researcher, in a cream cardigan, holding glasses and a notebook of sketches",
    band: "#f4eaf3",
    accentDeep: "#6b3d6e",
    accentSoft: "#f7e8f3",
  },
  {
    id: "leveling",
    shortLabel: "Next Level",
    badge: "05 / 05 · LOOKING AHEAD",
    title: "What's Next?",
    paragraphs: [
      "One of the things I love most about working in technology is that there will always be something new to learn. The more I explore computer science, the more I realize how many fascinating areas I've yet to discover.",
      "I'm particularly interested in cybersecurity and how we can protect increasingly intelligent systems, especially as artificial intelligence becomes more integrated into our everyday lives. I'm also looking to deepen my understanding of DevOps, cloud architecture and AI engineering, with the goal of becoming a more well-rounded engineer who understands how software is built, deployed, secured and maintained.",
    ],
    quests: ["Quest", "Leveling Up"],
    tagCaption: "CURRENTLY EXPLORING",
    tags: ["Cybersecurity", "AI Security", "DevOps", "Cloud Architecture", "AI Engineering"],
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

/** XP awarded for each correct outfit. Five rounds land on 100 XP. */
export const XP_PER_ROUND = 20;

/** Five rounds, in play order. The correct outfit is `personaId`. */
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
      researcher: "The Atari cartridge can wait. This Friday flake wants the magnifying glass.",
      leveling: "Love a bonus quest, but this flaky checkout wants the detective coat first.",
    },
  },
  {
    id: "ship-app",
    personaId: "engineer",
    prompt:
      "The team needs a full-stack web or cross-platform travel app shipped cleanly from UI to database!",
    highlight:
      "At MARSworx she built full-stack features with C#, .NET, and Blazor. She co-founded Wanderquest and coded it with her co-founder. On We The Pixies she is a game developer helping with the coding in TypeScript, Vue.js, and Phaser 3.",
    hints: {
      tester: "I can test it once it exists. This one wants the laptop-and-coffee builder.",
      trainer: "The workshop can wait. Send the full-stack sweater.",
      researcher: "I'd read the notebook. This one wants the laptop-and-coffee builder.",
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
      researcher: "The MRI labels can wait. The model and the workshop want the rose blazer.",
      leveling: "End-to-end AI is the bonus path. This round wants the workshop lead.",
    },
  },
  {
    id: "atari-lab",
    personaId: "researcher",
    prompt:
      "A classic Atari 2600 cartridge needs reverse-engineering, and a set of knee MRI labels needs a careful review — who do you send in?",
    highlight:
      "As a summer Research Assistant at the University of Calgary, Ana reverse-engineered Atari 2600 games with a professor. In the Knee MRI Abnormality Detection hackathon she worked on data augmentation and label review, and she writes about AI, ethics, and being human on Substack.",
    hints: {
      engineer: "I can ship the feature. This cartridge and these labels want the researcher with the notebook.",
      tester: "I'd test the build. Reading the game and the scans wants the research notes.",
      trainer: "I can workshop the model later. This round wants the Atari researcher.",
      leveling: "Future quests can wait. Send the lavender notebook.",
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
      researcher: "I reverse-engineer the cartridge. The bonus quest wants the leveling-up jacket.",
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
