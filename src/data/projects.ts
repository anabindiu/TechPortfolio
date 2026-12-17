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
    subtitle: "Co-founded, with the UI/UX and the social feed and challenges in my hands.",
    story:
      "I co-founded WanderQuest with a collaborator, and we made the product decisions together. The app turns a city into a set of challenges, with a social side for sharing progress. I led the UI/UX design. I was primarily responsible for building and coding the social feed and the challenges.",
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
    subtitle: "Volunteer gameplay and UI for a community recreation of Pixie Hollow.",
    story:
      "We The Pixies is a community recreation of Pixie Hollow, built by volunteers. I contribute gameplay systems and UI for the project. Those pieces are written in TypeScript, with Vue.js and Phaser 3. It is ongoing community work, not a product I own.",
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
    subtitle: "Workshops for the community, and charge of AWS Amplify.",
    story:
      "HerAI: Women in AI/ML is a student community at the University of Calgary. As Vice President of Technology, I organize and lead hands-on AI/ML workshops. I am also in charge of AWS Amplify for the HerAI site. The public site introduces the club, its mission, and how students join.",
    workedOn: [
      "Taking charge of AWS Amplify for HerAI.",
      "Organizing technical AI/ML workshops.",
      "Leading hands-on sessions for the community.",
    ],
    mockups: [
      { file: "herai-1.jpg", label: "Home", alt: "HerAI homepage, introducing the student club" },
      { file: "herai-2.jpg", label: "Mission", alt: "HerAI mission: empower, develop, and connect" },
      { file: "herai-3.jpg", label: "Join", alt: "HerAI member sign-up and site footer" },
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
    subtitle: "Two public Kaggle notebooks on preparing and reviewing knee MRI data.",
    story:
      "This is a machine learning study of knee MRI scans, shared as two public Kaggle notebooks. One notebook is about training and augmentation: preparing images and trying how a model sees them. The other reviews fracture and MCL labels. I do not treat the work as a clinical result, and this page does not publish an accuracy claim.",
    workedOn: [
      "Preparing MRI images so a model can read them.",
      "Experimenting with model approaches for abnormality detection.",
      "Evaluating how those models behaved, without treating the result as a diagnosis.",
    ],
    mockups: [
      {
        file: "knee-mri-1.jpg",
        label: "Training notebook",
        alt: "Editorial card for the Training and Augmentation Kaggle notebook",
      },
      {
        file: "knee-mri-2.jpg",
        label: "Label review",
        alt: "Editorial card for the Fracture and MCL label review notebook",
      },
      {
        file: "knee-mri-3.jpg",
        label: "No clinical claim",
        alt: "Editorial card noting the knee MRI study makes no clinical claim",
      },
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
    subtitle: "A sealed-envelope invitation for Maria and Flaviu, in TypeScript.",
    story:
      "I designed and built an interactive wedding invitation for Maria and Flaviu as a small TypeScript site. It opens from a sealed envelope, then carries the date, the venue, a dress-code palette, and an RSVP. The page is responsive and can be read in Romanian or English. The live invitation is on the web, and the source is on GitHub.",
    workedOn: [
      "Designing the invitation as a responsive web page.",
      "Building the interactive flows in TypeScript.",
      "Laying out event details so they stay clear on small screens.",
    ],
    mockups: [
      { file: "wedding-1.jpg", label: "The seal", alt: "Wedding invitation envelope, press the seal to begin" },
      { file: "wedding-2.jpg", label: "Reception and venue", alt: "Wedding invitation reception time and venue" },
      { file: "wedding-3.jpg", label: "Dress code and RSVP", alt: "Wedding invitation dress code palette and RSVP form" },
    ],
    links: [
      { label: "Open the invitation", url: "https://flaviumariawedding.com/" },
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
