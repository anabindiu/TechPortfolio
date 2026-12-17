export type ProjectMockup = {
  file: string;
  label: string;
  alt: string;
};

export type ProjectLink = {
  label: string;
  url: string;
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
  /** Real https links only. Leave the array empty when there is no public URL. */
  links: ProjectLink[];
};

/**
 * Mockup files live in public/images/projects/ and use the `file` name below.
 * Until that file exists, the slot shows its label.
 */
export const projects: Project[] = [
  {
    id: "wanderquest",
    title: "Wanderquest – Travel Challenge App",
    eyebrow: "Co-founder · UI/UX · Flutter",
    summary:
      "A travel challenge app I co-founded. I led the UI/UX design, and I built the social feed and the challenges.",
    tags: ["Flutter", "Firebase", "UI/UX", "Product design"],
    subtitle: "Co-founded with a collaborator, with shared product decisions and my UI/UX design.",
    story:
      "I co-founded WanderQuest, and we made the product decisions together. I led the UI/UX design for the app, and I was primarily responsible for building and coding the social feed and the challenges.",
    workedOn: [
      "Co-founded the app and made product decisions collaboratively.",
      "Led UI/UX design for the app.",
      "Built and coded the social feed and challenges features.",
    ],
    mockups: [
      {
        file: "wanderquest-1.jpg",
        label: "Challenges",
        alt: "WanderQuest challenges list on iPhone",
      },
      {
        file: "wanderquest-2.jpg",
        label: "A challenge",
        alt: "WanderQuest challenge detail on iPhone",
      },
      {
        file: "wanderquest-3.jpg",
        label: "Leaderboard",
        alt: "WanderQuest leaderboard on iPhone",
      },
    ],
    links: [
      {
        label: "View on App Store",
        url: "https://apps.apple.com/ca/app/wanderquest/id6473301591",
      },
    ],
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
      {
        file: "wethepixies-1.jpg",
        label: "Homepage",
        alt: "We The Pixies homepage, with the header and Play scene",
      },
      {
        file: "wethepixies-2.jpg",
        label: "Legacy and news",
        alt: "We The Pixies Legacy introduction and latest posts",
      },
      {
        file: "wethepixies-3.jpg",
        label: "Site artwork",
        alt: "We The Pixies title artwork from the site",
      },
    ],
    links: [{ label: "Visit We The Pixies", url: "https://wethepixies.net/" }],
  },
  {
    id: "herai",
    title: "HerAI: Women in AI/ML",
    eyebrow: "Vice president of technology · AWS Amplify",
    summary:
      "Technical AI/ML workshops for the community, and the AWS Amplify setup for HerAI, led as Vice President of Technology.",
    tags: ["AI/ML", "Workshops", "Community", "AWS Amplify"],
    subtitle: "Workshops for the HerAI community, and charge of AWS Amplify.",
    story:
      "As Vice President of Technology at HerAI: Women in AI/ML, I organize and lead technical AI/ML workshops. I am also in charge of AWS Amplify for HerAI.",
    workedOn: [
      "Taking charge of AWS Amplify for HerAI.",
      "Organizing technical AI/ML workshops.",
      "Leading hands-on sessions for the community.",
    ],
    mockups: [
      { file: "herai-1.jpg", label: "Add workshop photo", alt: "HerAI workshop photo" },
      { file: "herai-2.jpg", label: "Add session slide", alt: "HerAI session slide" },
      { file: "herai-3.jpg", label: "Add community moment", alt: "HerAI community moment" },
    ],
    links: [{ label: "Visit HerAI", url: "https://herai-ucalgary.ca/#/" }],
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
      { file: "knee-mri-1.jpg", label: "Add MRI preprocessing visual", alt: "Knee MRI preprocessing visual" },
      { file: "knee-mri-2.jpg", label: "Add model experiment visual", alt: "Knee MRI model experiment visual" },
      { file: "knee-mri-3.jpg", label: "Add evaluation visual", alt: "Knee MRI evaluation visual" },
    ],
    links: [
      {
        label: "Training & Augmentation (Kaggle)",
        url: "https://www.kaggle.com/code/anabindiu/cristina-training-augmentation",
      },
      {
        label: "Fracture & MCL Label Review (Kaggle)",
        url: "https://www.kaggle.com/code/anabindiu/cristina-fracture-mcl-label-review",
      },
    ],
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
      { file: "wedding-1.jpg", label: "Add invitation hero", alt: "Wedding invitation hero" },
      { file: "wedding-2.jpg", label: "Add event details screen", alt: "Wedding invitation event details" },
      { file: "wedding-3.jpg", label: "Add interactive flow", alt: "Wedding invitation interactive flow" },
    ],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/anabindiu/maria-flaviu-s-wedding-pages",
      },
    ],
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
