export type ProjectMockup = {
  file: string;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  tags: string[];
  subtitle: string;
  story: string;
  workedOn: string[];
  mockups: ProjectMockup[];
  /** Real https URL, or "" until one exists. Do not invent a link. */
  url: string;
  ctaLabel: string;
};

/**
 * Mockup files live in public/images/projects/ and use the `file` name below.
 * Until that file exists, the slot shows its label.
 */
export const projects: Project[] = [
  {
    id: "wanderquest",
    title: "Wanderquest – Travel Challenge App",
    eyebrow: "Co-founder & product design · Flutter",
    summary:
      "A concept app that turns exploring cities into interactive challenges: maps, prompts, and rewards, built with Flutter and Firebase.",
    tags: ["Flutter", "Firebase", "UI/UX", "Product design"],
    subtitle: "A concept app that turns trips into playful travel challenges, built in collaboration with a colleague.",
    story:
      "I co-created WanderQuest with a colleague — we worked together on the business idea, branding, marketing strategy, and the app itself. Our goal was to help travelers discover cities through curated challenges, rewards, and point-based progress.",
    workedOn: [
      "Defining the business idea and core user flows.",
      "Designing the experience and visual direction.",
      "Building the cross-platform app with Flutter and Firebase.",
      "Supporting marketing copy and landing page content.",
    ],
    mockups: [
      { file: "wanderquest-1.jpg", label: "Add WanderQuest mockup 1" },
      { file: "wanderquest-2.jpg", label: "Add WanderQuest mockup 2" },
      { file: "wanderquest-3.jpg", label: "Add map/challenges screen" },
    ],
    url: "",
    ctaLabel: "View WanderQuest website",
  },
  {
    id: "pixies",
    title: "We The Pixies",
    eyebrow: "Volunteer game developer · TypeScript",
    summary:
      "Gameplay and UI for a community recreation of Pixie Hollow, built with TypeScript, Vue.js, and Phaser 3.",
    tags: ["TypeScript", "Vue.js", "Phaser 3"],
    subtitle: "A community recreation of Pixie Hollow, contributed as a volunteer game developer.",
    story:
      "I contribute gameplay and UI systems to We The Pixies, a community recreation of Pixie Hollow. The work is in TypeScript, Vue.js, and Phaser 3.",
    workedOn: [
      "Contributing gameplay systems.",
      "Contributing UI systems for the community project.",
      "Building those pieces with TypeScript, Vue.js, and Phaser 3.",
    ],
    mockups: [
      { file: "pixies-1.jpg", label: "Add gameplay screenshot" },
      { file: "pixies-2.jpg", label: "Add UI screenshot" },
      { file: "pixies-3.jpg", label: "Add world screenshot" },
    ],
    url: "",
    ctaLabel: "Project link",
  },
  {
    id: "marsworx",
    title: "MARSworx – Full-Stack & QA Automation",
    eyebrow: "Junior software developer · C# / .NET",
    summary:
      "Full-stack features and cloud workflows, plus automated UI and component tests, for a Calgary product team.",
    tags: ["C#", ".NET", "Blazor", "Azure Functions", "Selenium", "bUnit"],
    subtitle: "Full-stack features, Azure workflows, and automated test suites in Calgary.",
    story:
      "At MARSworx I built full-stack features and cloud workflows with C#, .NET, Blazor WebAssembly, and Azure Functions, and I built automated UI and component test suites with Selenium WebDriver and bUnit.",
    workedOn: [
      "Building full-stack features with C#, .NET, and Blazor WebAssembly.",
      "Building cloud workflows with Azure Functions.",
      "Writing automated UI tests with Selenium WebDriver.",
      "Writing component tests with bUnit.",
    ],
    mockups: [
      { file: "marsworx-1.jpg", label: "Add product screenshot" },
      { file: "marsworx-2.jpg", label: "Add Blazor screen" },
      { file: "marsworx-3.jpg", label: "Add test workflow" },
    ],
    url: "",
    ctaLabel: "Company site",
  },
  {
    id: "herai",
    title: "HerAI: Women in AI/ML",
    eyebrow: "Vice president of technology · Workshops",
    summary:
      "Technical AI/ML workshops and community initiatives, led as Vice President of Technology.",
    tags: ["AI/ML", "Workshops", "Community"],
    subtitle: "Hands-on AI/ML workshops for the HerAI community.",
    story:
      "As Vice President of Technology at HerAI: Women in AI/ML, I organize and lead technical AI/ML workshops for the community.",
    workedOn: [
      "Organizing technical AI/ML workshops.",
      "Leading hands-on sessions for the community.",
      "Supporting HerAI’s technology programming as VP of Technology.",
    ],
    mockups: [
      { file: "herai-1.jpg", label: "Add workshop photo" },
      { file: "herai-2.jpg", label: "Add session slide" },
      { file: "herai-3.jpg", label: "Add community moment" },
    ],
    url: "",
    ctaLabel: "HerAI website",
  },
  {
    id: "laviart",
    title: "Laviart Interiors",
    eyebrow: "Freelance web developer · WordPress",
    summary:
      "WordPress web development and digital customer experience for a Calgary interiors studio.",
    tags: ["WordPress", "Customer experience"],
    subtitle: "WordPress development and the digital customer experience, freelance in Calgary.",
    story:
      "I freelance as a web developer for Laviart Interiors in Calgary, building the WordPress site and shaping the digital customer experience.",
    workedOn: [
      "WordPress web development.",
      "Shaping the digital customer experience.",
      "Freelance delivery for a Calgary interiors studio.",
    ],
    mockups: [
      { file: "laviart-1.jpg", label: "Add homepage screenshot" },
      { file: "laviart-2.jpg", label: "Add interiors page" },
      { file: "laviart-3.jpg", label: "Add mobile view" },
    ],
    url: "",
    ctaLabel: "View website",
  },
  {
    id: "knee-mri",
    title: "Knee MRI Abnormality Detection",
    eyebrow: "Machine learning · Medical imaging",
    summary:
      "A machine learning project exploring automated detection of knee abnormalities from MRI scans, focused on image preprocessing, model experimentation, and evaluation.",
    tags: ["Python", "Machine Learning", "Medical Imaging", "Computer Vision"],
    subtitle: "Exploring how MRI scans of the knee can be prepared, modeled, and evaluated.",
    story:
      "This is a machine learning study of knee MRI scans. The work stays with the practical pieces: preparing images, trying models, and evaluating what those models actually do. It does not claim a clinical result.",
    workedOn: [
      "Preparing MRI images so a model can read them.",
      "Experimenting with model approaches for abnormality detection.",
      "Evaluating how those models behaved, without treating the result as a diagnosis.",
    ],
    mockups: [
      { file: "knee-mri-1.jpg", label: "Add MRI preprocessing visual" },
      { file: "knee-mri-2.jpg", label: "Add model experiment visual" },
      { file: "knee-mri-3.jpg", label: "Add evaluation visual" },
    ],
    // Optional: set a real https URL when there is one. Leave empty otherwise.
    url: "",
    ctaLabel: "Project link",
  },
  {
    id: "wedding",
    title: "Interactive Wedding Invitation",
    eyebrow: "Web design · Front-end development",
    summary:
      "A custom interactive wedding invitation website in TypeScript: a playful, responsive digital invite with event details and interactive flows.",
    tags: ["TypeScript", "Interactive UI", "Front-End", "Responsive Design"],
    subtitle: "A playful, responsive digital invitation with event details and interactive flows.",
    story:
      "I designed and built a custom wedding invitation as a small website. It is written in TypeScript, meant to feel playful on a phone, and it carries the event details through interactive flows.",
    workedOn: [
      "Designing the invitation as a responsive web page.",
      "Building the interactive flows in TypeScript.",
      "Laying out event details so they stay clear on small screens.",
    ],
    mockups: [
      { file: "wedding-1.jpg", label: "Add invitation hero" },
      { file: "wedding-2.jpg", label: "Add event details screen" },
      { file: "wedding-3.jpg", label: "Add interactive flow" },
    ],
    url: "https://github.com/anabindiu/maria-flaviu-s-wedding-pages",
    ctaLabel: "View on GitHub",
  },
];

export const techStack = [
  "C# / .NET",
  "Blazor",
  "TypeScript",
  "React",
  "Vue.js",
  "Flutter",
  "Firebase",
  "Azure Functions",
  "Selenium & bUnit",
  "Python",
  "SQL",
  "Git & GitLab",
  "UI/UX",
  "Testing",
];

const projectImages = import.meta.glob("../../public/images/projects/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>;

export function projectImage(file: string): string | null {
  const match = Object.entries(projectImages).find(([path]) => path.endsWith(`/${file}`));
  return match ? match[1] : null;
}
