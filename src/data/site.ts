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
  title: "Hi, I'm Ana!",
  paragraphs: [
    "Originally from Romania and now based in Calgary, Canada, I'm a computer science graduate with a love for technology, creativity and understanding how the world works.",
    "I've always been fascinated by subjects that make me question what I know. Whether it's computer science, philosophy, psychology or artificial intelligence, I love exploring ideas that challenge the way I think.",
    "One of my favourite things about technology is how much room there is for imagination. I can have an idea one evening and spend the next few days figuring out how to bring it to life.",
    "When I'm away from my computer, you'll probably find me somewhere in the mountains, travelling, painting, taking photographs or working on another creative project.",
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
  link?: string;
};

export const experience: ExperienceItem[] = [
  {
    id: "dataannotation",
    organization: "DataAnnotation",
    role: "AI Trainer – Coding & Technical Evaluation · Remote",
    dates: "Jul 2026 – Dec 2026",
    points: [
      "Evaluated AI-generated code and technical responses for accuracy, reasoning and instruction-following.",
      "Developed and validated Python programming tasks, identified logical errors and provided structured feedback to improve model performance.",
    ],
  },
  {
    id: "laviart",
    organization: "Laviart Interiors",
    role: "Web Developer & Customer Experience Lead · Calgary, AB",
    dates: "Oct 2025 – Present",
    points: [
      "Design and maintain a responsive WordPress website, improving navigation and user experience.",
      "Collaborate with clients to translate business requirements into functional website features.",
    ],
  },
  {
    id: "marsworx",
    organization: "MARSworx",
    role: "Junior Software Developer · Calgary, AB",
    dates: "Apr 2024 – Sep 2025",
    points: [
      "Increased automated test coverage by 40% and reduced manual testing by 60% using Selenium WebDriver and bUnit.",
      "Designed and deployed an automated PDF reporting system using QuestPDF, Azure Functions and Azure Blob Storage.",
      "Implemented event-driven cloud workflows using Azure Event Grid and queue triggers.",
    ],
  },
  {
    id: "nobal",
    organization: "NOBAL Technologies Inc.",
    role: "Software Developer · Calgary, AB",
    dates: "Sep 2022 – Dec 2022",
    points: [
      "Developed interactive smart mirror applications for retail and hospitality clients using C++ and Qt.",
      "Diagnosed and resolved critical software bugs while implementing improvements based on client feedback.",
    ],
  },
  {
    id: "research",
    organization: "University of Calgary",
    role: "Research Assistant · Calgary, AB",
    dates: "May 2022 – Aug 2022",
    points: [
      "Reverse-engineered over 1,000 binary code sequences from Atari 2600 games to support AI research.",
      "Analyzed game instruction sets and documented experimental findings for academic research.",
    ],
  },
  {
    id: "pixies",
    organization: "We The Pixies",
    role: "Volunteer Game Developer · Remote",
    dates: "Jul 2026 – Present",
    points: [
      "Develop interactive minigames for a community-led recreation of Disney's Pixie Hollow.",
      "Debug gameplay mechanics and collaborate on feature development, testing and code reviews through GitLab.",
    ],
  },
  {
    id: "herai",
    organization: "HerAI: Women in AI/ML",
    role: "Vice President of Technology",
    dates: "Sep 2023 – Present",
    points: [
      "Lead technology initiatives and facilitate hands-on AI/ML workshops for 50+ community members.",
      "Develop technical learning resources, evaluate emerging technologies and support HerAI's digital platforms.",
    ],
  },
  {
    id: "samaritan",
    organization: "Samaritan's Purse Canada",
    role: "Volunteer · Calgary, AB",
    dates: "Nov 2025 – Dec 2025",
    points: [
      "Organized, sorted, and prepared donated items for international relief distribution.",
      "Collaborated with volunteers to pack supplies efficiently in a high-volume environment.",
      "Performed logistics and quality checks to ensure donated items met shipping standards.",
    ],
  },
  {
    id: "wavemakers",
    organization: "Wavemakers",
    role: "Cohort 17 Student · Certificate of Completion",
    dates: "Feb 2023 – Mar 2023",
    link: "https://credentials.wavemakers.network/verifier?id=233f9d64-eccc-41ea-8f3a-f46d4c2a3b9c&dbl=to",
    points: [
      "Completed immersive training focused on social and environmental initiatives, project management, teamwork, and problem-solving.",
      "Led a project exploring sustainable and affordable approaches to improving urban infrastructure in Canada.",
      "Helped organize a community contest that encouraged participants to develop innovative infrastructure design ideas.",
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
      "It's Friday afternoon, and a new feature keeps failing before release. Who should investigate and test it?",
    highlight:
      "Correct answer! ✨\nYou picked the right Ana! During my time at MARSworx, I wrote automated tests using Selenium, C# and bUnit to help catch issues before release.",
    hints: {
      engineer: "I could build it, but this needs the testing detective.",
      trainer: "I can evaluate models later. This one needs the QA engineer.",
      researcher: "The research can wait. This one needs the testing coat.",
      leveling: "Future quests can wait. This one needs the QA detective.",
    },
  },
  {
    id: "ship-app",
    personaId: "engineer",
    prompt:
      "You have an idea for a travel app, but someone needs to bring it to life.",
    highlight:
      "Correct answer! ✨\nYou picked the right Ana! I co-founded WanderQuest, a gamified travel application, where I helped lead development using Flutter and Firebase. I've also built full-stack solutions with C#, .NET, and Blazor at MARSworx.",
    hints: {
      tester: "I can test it, but this needs the builder.",
      trainer: "The workshop can wait. This needs the engineer.",
      researcher: "The research can wait. This needs the developer.",
      leveling: "Future tech is cool, but this needs the builder now.",
    },
  },
  {
    id: "ai-workshop",
    personaId: "trainer",
    prompt:
      "An AI model is confidently giving incorrect answers. Someone needs to evaluate its reasoning and provide feedback.",
    highlight:
      "Correct answer! ✨\nYou picked the right Ana! Through DataAnnotation, I evaluated and improved large language model (LLM) responses, assessed their accuracy and reasoning, debugged AI-generated code and provided structured feedback to improve model performance.",
    hints: {
      engineer: "I can build it. This needs the AI trainer.",
      tester: "I can test it. This needs the AI evaluator.",
      researcher: "The research can wait. This needs the AI lead.",
      leveling: "Future-me loves AI engineering. Today this needs the trainer.",
    },
  },
  {
    id: "atari-lab",
    personaId: "researcher",
    prompt:
      "You've discovered a video game from the 1980s and want to understand how it was programmed.",
    highlight:
      "Correct answer! ✨\nYou picked the right Ana! As a Research Assistant at the University of Calgary, I worked alongside a professor to reverse-engineer Atari 2600 games, exploring how early video games were programmed and how their underlying systems worked.",
    hints: {
      engineer: "I can code it. This needs the researcher.",
      tester: "I can test it. This needs the researcher.",
      trainer: "I can teach it. This needs the reverse-engineer.",
      leveling: "Future work awaits. This needs the researcher.",
    },
  },
  {
    id: "bonus-quest",
    personaId: "leveling",
    prompt:
      "With AI becoming part of everyday life, you're looking for someone eager to explore how to make these systems more secure.",
    highlight:
      "Correct answer! ✨\nYou picked the right Ana! I'm particularly interested in cybersecurity and how we can protect increasingly intelligent systems, especially as artificial intelligence becomes more integrated into our everyday lives. I'm also looking to deepen my understanding of DevOps, cloud architecture and AI engineering.",
    hints: {
      engineer: "I ship the app. This future work needs the emerging specialist.",
      tester: "I catch bugs today. This growth needs future-Ana.",
      trainer: "I teach today. This growth needs the leveling-up coat.",
      researcher: "I study the past. This growth needs the future specialist.",
    },
  },
];

export const contact = {
  title: "Let's Connect",
  body: "I'm currently exploring opportunities in software development, quality assurance and artificial intelligence. Whether you have an opportunity in mind, would like to collaborate or simply want to have a conversation about technology, I'd love to hear from you.",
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
