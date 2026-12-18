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
    eyebrow: "Co-founder · Coding lead · UI/UX",
    summary:
      "A travel challenge app I co-founded. I was a coding lead alongside my co-founder — we coded it together — and I led the UI/UX and owned the social feed and challenges.",
    tags: ["Flutter", "Firebase", "Figma", "Jira", "UI/UX", "Product design"],
    subtitle: "Co-founder and coding lead. We built the app together.",
    story:
      "I co-founded WanderQuest with a collaborator, and we made the product decisions together. Design started in Figma, and we used Jira to keep the project organized. I was a coding lead alongside my co-founder, and we both coded the app. I led the UI/UX, and I owned the social feed and the challenges.",
    workedOn: [
      "Co-founded the app and made product decisions collaboratively.",
      "Starting the design in Figma and tracking the work in Jira.",
      "Coded the app together as a coding lead alongside my co-founder.",
      "Led UI/UX design and owned the social feed and challenges.",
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
      { label: "Visit Wanderquest Website", url: "https://wanderquest.my.canva.site/home" },
      {
        label: "View on App Store",
        url: "https://apps.apple.com/ca/app/wanderquest/id6473301591",
      },
    ],
  },
  {
    id: "pixies",
    title: "We The Pixies",
    eyebrow: "Game developer · TypeScript",
    summary:
      "Game developer on the We The Pixies team, helping with the coding in TypeScript, Vue.js, and Phaser 3.",
    tags: ["TypeScript", "Vue.js", "Phaser 3"],
    subtitle: "A game developer on the team, helping with the coding.",
    story:
      "I am a game developer on the We The Pixies team, a community recreation of Pixie Hollow. I help with the coding: gameplay and UI in TypeScript, Vue.js, and Phaser 3. It is ongoing team work, not a product I own.",
    workedOn: [
      "Working as a game developer on the team.",
      "Helping with the coding for gameplay and UI.",
      "Writing those pieces in TypeScript, Vue.js, and Phaser 3.",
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
    links: [
      { label: "Visit We The Pixies", url: "https://wethepixies.net/" },
      { label: "View on GitLab", url: "https://gitlab.com/faradayms/WeThePixies" },
    ],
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
    eyebrow: "Hackathon · Machine learning · Medical imaging",
    summary:
      "A hackathon project exploring automated detection of knee abnormalities from MRI scans, focused on image preprocessing, model experimentation, and evaluation.",
    tags: ["Hackathon", "Python", "Machine Learning", "Medical Imaging", "Computer Vision"],
    subtitle: "A hackathon study, shared as two public Kaggle notebooks.",
    story:
      "This hackathon project is a machine learning study of knee MRI scans, shared as two public Kaggle notebooks. One notebook is about training and augmentation: preparing images and trying how a model sees them. The other reviews fracture and MCL labels. I do not treat the work as a clinical result, and this page does not publish an accuracy claim.",
    workedOn: [
      "Built the study for a hackathon.",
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
    tags: ["TypeScript", "Interactive UI", "Front-End", "Responsive Design", "Google Sheets"],
    subtitle: "A sealed-envelope invitation for Maria and Flaviu, in TypeScript.",
    story:
      "I designed and built an interactive wedding invitation for Maria and Flaviu as a small TypeScript site. It opens from a sealed envelope, then carries the date, the venue, a dress-code palette, and an RSVP. RSVP responses are stored in Google Sheets. The page is responsive and can be read in Romanian or English.",
    workedOn: [
      "Designing the invitation as a responsive web page.",
      "Building the interactive flows in TypeScript.",
      "Storing RSVP responses in Google Sheets.",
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
  // Programming Languages
  "C#",
  "Python",
  "JavaScript",
  "TypeScript",
  "Java",
  "C++",
  "Dart",
  "SQL",
  // Frameworks & Web Development
  ".NET",
  "Blazor WebAssembly",
  "React",
  "Flutter",
  "HTML5",
  "REST APIs",
  // Testing & Automation
  "Selenium WebDriver",
  "xUnit",
  "bUnit",
  "Moq",
  "Postman",
  "UI Testing",
  "Integration Testing",
  "API Testing",
  // AI & Machine Learning
  "LLM Evaluation",
  "AI Training",
  "Data Annotation",
  "Prompt Evaluation",
  "Code Review",
  "Data Augmentation",
  // Cloud & Developer Tools
  "Azure Functions",
  "Azure Blob Storage",
  "Azure Event Grid",
  "AWS Amplify",
  "Git",
  "GitLab",
  // Databases & Systems
  "MySQL",
  "Firebase Firestore",
  "Linux",
  "NoSQL",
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
