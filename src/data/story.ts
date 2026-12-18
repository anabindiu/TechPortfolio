export type AnaAge = "baby" | "child" | "teen" | "adult";

export type AnaOutfit =
  | "onesie"
  | "school"
  | "travel"
  | "teen"
  | "labcoat"
  | "gown"
  | "denim"
  | "cozy"
  | "gown"
  | "sundress";

export type StoryChapter = {
  id: string;
  title: string;
  when: string;
  place: string;
  body: string;
  /** What Ana says or thinks when she stops in this scene. */
  thought: string;
  age: AnaAge;
  outfit: AnaOutfit;
  /** The thing in the scene a visitor can click to zoom in on. x/y are in the 1600x900 scene space. */
  activity: { x: number; y: number; zoom: number; label: string; detail: string };
  /** Drop a JPG, PNG, or WebP at public/images/story/ with this name to show a real photo next to the chapter. */
  photo: string;
  cta?: { label: string; href: string };
};

export const storyChapters: StoryChapter[] = [
  {
    id: "baby",
    title: "Where it started",
    when: "Early 2000s",
    place: "Home, Romania",
    body: "When I was little, I fell completely in love with animation and Disney movies. I would sit in front of the TV and watch the same stories again and again.",
    thought: "Again! Play it again!",
    age: "baby",
    outfit: "onesie",
    activity: {
      x: 1035,
      y: 560,
      zoom: 2.4,
      label: "The TV",
      detail: "Castles, fireworks, and characters who felt alive. Before I knew what a computer was, I knew I loved worlds that someone had imagined and then made real.",
    },
    photo: "01-baby.jpg",
  },
  {
    id: "games",
    title: "Borrowing my parents' computer",
    when: "Childhood",
    place: "Home, Romania",
    body: "I kept asking my parents for their computer so I could try the newest Disney games, and I played the Barbie games too. I was so excited every time a new one came out.",
    thought: "Whoever gets to build these must be so cool.",
    age: "child",
    outfit: "school",
    activity: {
      x: 1010,
      y: 470,
      zoom: 2.6,
      label: "The family computer",
      detail: "A big beige monitor, a clicky mouse, and a dress-up game loading one pixel at a time. This is the first time I wondered who was on the other side, building these.",
    },
    photo: "02-games.jpg",
  },
  {
    id: "math",
    title: "The safe path, and loving math",
    when: "Grades 1–12",
    place: "School, Romania",
    body: "I wanted to take the safe path, so tech and animation went on pause and I told my parents I would become a doctor. I still loved computers, and math and logic were my favorite classes. School in Romania was hard, but I found solving math problems fun.",
    thought: "I'll be a doctor one day… but this problem first.",
    age: "child",
    outfit: "school",
    activity: {
      x: 980,
      y: 400,
      zoom: 2.2,
      label: "The chalkboard",
      detail: "Grades 1 to 12 in Romania were demanding. I liked the moment a hard problem finally gave in. Years later, that is the same feeling I get when a bug finally makes sense.",
    },
    photo: "03-math.jpg",
  },
  {
    id: "london",
    title: "London with my family",
    when: "2010",
    place: "South Kensington, London",
    body: "In 2010 my sister, my parents, and I went to London. We visited the Victoria & Albert Museum, the Natural History Museum, and the Science Museum. I fell in love with museums.",
    thought: "Can we go to every single one?",
    age: "child",
    outfit: "travel",
    activity: {
      x: 1180,
      y: 430,
      zoom: 2.1,
      label: "Exhibition Road",
      detail: "Three museums on one street. The terracotta towers of the Natural History Museum, the V&A, and the Science Museum next door. My sister and I wanted to see everything.",
    },
    photo: "04-london.jpg",
  },
  {
    id: "science-museum",
    title: "The Science Museum",
    when: "2010",
    place: "Science Museum, London",
    body: "What I loved even more than the museums was stopping at every screen and playing with the technology. I was amazed by how fast it was growing. I told my parents: I will work on this one day. I will be part of tech change. I wanted to stay there all day, and I hope I get to go back soon.",
    thought: "I will work on this one day.",
    age: "child",
    outfit: "travel",
    activity: {
      x: 1020,
      y: 520,
      zoom: 2.5,
      label: "The interactive screen",
      detail: "Every touch screen, every button, every exhibit that reacted to me. This was my favourite museum of the three, and it is the place where I first said it out loud: I will be part of tech change.",
    },
    photo: "05-science-museum.jpg",
  },
  {
    id: "canada",
    title: "Moving to Canada",
    when: "2014",
    place: "Lake Louise, Alberta",
    body: "In 2014 we moved from Romania to Canada. We visited Lake Louise and I loved it, but being so far from home was hard. I felt lost in who I was in this new country.",
    thought: "It's beautiful… but home feels so far away.",
    age: "teen",
    outfit: "travel",
    activity: {
      x: 1060,
      y: 420,
      zoom: 1.9,
      label: "Lake Louise",
      detail: "Turquoise water, the Victoria Glacier, and pine trees everywhere. One of the most beautiful places I had ever seen, on one of the most uncertain chapters of my life.",
    },
    photo: "06-canada.jpg",
  },
  {
    id: "high-school",
    title: "High school, pre-med",
    when: "2014–2018",
    place: "High school, Calgary",
    body: "When I started school in Canada, I still thought medicine was the smartest choice. There is always a need for doctors, and it is a stable career. So I studied hard and took every med-option class in high school.",
    thought: "Biology, chemistry, physics. Stay on the plan.",
    age: "teen",
    outfit: "teen",
    activity: {
      x: 1080,
      y: 430,
      zoom: 2.3,
      label: "The anatomy poster",
      detail: "Every science class I could fit in. I was proud of the plan and worked hard at it, even when a small part of me kept wandering back to the computer lab.",
    },
    photo: "07-high-school.jpg",
  },
  {
    id: "mru",
    title: "Chemistry at Mount Royal",
    when: "2018",
    place: "Mount Royal University",
    body: "I graduated high school in 2018 and started a chemistry degree at Mount Royal University. I tried, and I felt I didn't belong. I felt called to something bigger. My cousin studied computer science, and friends kept telling me I would love it. So I switched, knowing I could still take the MCAT later if I had to.",
    thought: "Maybe I was never meant to be in this lab.",
    age: "teen",
    outfit: "labcoat",
    activity: {
      x: 1150,
      y: 560,
      zoom: 2.3,
      label: "The signpost",
      detail: "One arrow pointed to Pre-Med. The other pointed to Computer Science. Switching felt scary. Keeping the MCAT as a backup made it feel possible.",
    },
    photo: "08-mru.jpg",
  },
  {
    id: "ucalgary",
    title: "First year of computer science",
    when: "University of Calgary",
    place: "University of Calgary",
    body: "My first year of computer science was at the University of Calgary. I had impostor syndrome. It felt like everyone around me had been coding since birth. I was one of four girls in my classes, and I felt behind. First year was brutal, and I got through it.",
    thought: "Everyone here is a genius. Am I behind?",
    age: "adult",
    outfit: "denim",
    activity: {
      x: 1000,
      y: 330,
      zoom: 2.1,
      label: "The lecture screen",
      detail: "Pointers, recursion, and a room full of people who seemed to understand it all instantly. I kept going to every lecture and every lab anyway.",
    },
    photo: "09-ucalgary.jpg",
  },
  {
    id: "click",
    title: "Second year: it clicked",
    when: "Second year",
    place: "University of Calgary",
    body: "In second year, something clicked. I started to understand how computers actually work, and I saw how creative and fun coding is.",
    thought: "Wait. I can build anything with this.",
    age: "adult",
    outfit: "denim",
    activity: {
      x: 1060,
      y: 470,
      zoom: 2.3,
      label: "The laptop",
      detail: "The moment code stopped being rules to memorize and became a way to make things. The same feeling I had in front of those Disney games, from the other side.",
    },
    photo: "10-click.jpg",
  },
  {
    id: "covid",
    title: "COVID and online school",
    when: "2020",
    place: "Home office, Calgary",
    body: "Then COVID moved all of school online. We were happy for a while. Without transit, I had more time to grow. But we lost human connection, and with it the chance to network.",
    thought: "More time to learn. Fewer people to learn with.",
    age: "adult",
    outfit: "cozy",
    activity: {
      x: 1040,
      y: 450,
      zoom: 2.4,
      label: "The video call",
      detail: "Lectures in little boxes and cameras off. I got faster at learning on my own, and I missed the people.",
    },
    photo: "11-covid.jpg",
  },
  {
    id: "graduation",
    title: "Graduation",
    when: "2023",
    place: "University of Calgary",
    body: "In 2023 I graduated. I was so happy and so excited to start working in tech.",
    thought: "I did it!",
    age: "adult",
    outfit: "gown",
    activity: {
      x: 1010,
      y: 430,
      zoom: 2.2,
      label: "The stage",
      detail: "The girl who felt behind in first year, walking across the stage with a computer science degree.",
    },
    photo: "12-graduation.jpg",
  },
  {
    id: "atari",
    title: "Research Assistant: Atari 2600",
    when: "Summer 2023",
    place: "University research lab",
    body: "That summer I was hired as a research assistant, working with a professor on reverse engineering Atari 2600 games. It was so much fun.",
    thought: "So that's how they fit a whole game in 4 KB.",
    age: "adult",
    outfit: "denim",
    activity: {
      x: 1020,
      y: 520,
      zoom: 2.5,
      label: "The Atari 2600",
      detail: "Wood-grain console, a joystick, and pages of disassembly. Taking old games apart to understand how they were built. Little Ana would have loved this.",
    },
    photo: "13-atari.jpg",
  },
  {
    id: "nobal",
    title: "NOBAL Technologies: iMirrors",
    when: "2023",
    place: "NOBAL Technologies",
    body: "Then I joined NOBAL Technologies, where I helped build iMirrors for hotels, fashion companies, and more. I loved it too. It was a startup, and unfortunately the company closed.",
    thought: "A mirror that talks back. How cool is that?",
    age: "adult",
    outfit: "denim",
    activity: {
      x: 1060,
      y: 440,
      zoom: 2.3,
      label: "The iMirror",
      detail: "Smart mirrors for hotel lobbies and fashion stores: a reflection with a screen inside it. Interactive tech in a real place, just like the museum screens I loved as a kid.",
    },
    photo: "14-nobal.jpg",
  },
  {
    id: "marsworx",
    title: "marsworx",
    when: "After NOBAL",
    place: "marsworx",
    body: "At marsworx I finally felt seen for my potential, and I loved the team. I was on a contract, and when it ended, it was the right time to explore new opportunities.",
    thought: "They saw my potential.",
    age: "adult",
    outfit: "denim",
    activity: {
      x: 1080,
      y: 420,
      zoom: 2.2,
      label: "The team board",
      detail: "Stand-ups, sticky notes, and a team that believed in me. Leaving was hard, and it came from people who wanted me to grow.",
    },
    photo: "15-marsworx.jpg",
  },
  {
    id: "laviart",
    title: "Laviart Interiors / Inspired",
    when: "Between marsworx and DataAnnotation",
    place: "Laviart Interiors / Inspired",
    body: "After my time at marsworx, I became more involved in my family's interior design business, working alongside my parents and sister. I've been responsible for developing and managing the website, handling customer inquiries and contributing creative ideas. We've also attended events together to showcase our work. It's been a wonderful opportunity to combine my technical background with my creative interests while working with the people I love.",
    thought: "Building something with the people I love.",
    age: "adult",
    outfit: "denim",
    activity: {
      x: 1050,
      y: 450,
      zoom: 2.3,
      label: "The design portfolio",
      detail: "Mood boards, color swatches, and project ideas. Creating beautiful spaces with my family, learning the business side of creativity, and discovering what it means to build something together.",
    },
    photo: "16-laviart.jpg",
  },
  {
    id: "dataannotation",
    title: "AI Trainer at DataAnnotation",
    when: "Now",
    place: "DataAnnotation, remote",
    body: "Then I became an AI trainer at DataAnnotation, and I have been loving it. It is freelance, so it is not the most stable, but it keeps me close to where technology is heading.",
    thought: "Teaching AI to be more helpful and more human.",
    age: "adult",
    outfit: "denim",
    activity: {
      x: 1030,
      y: 470,
      zoom: 2.4,
      label: "The AI chat",
      detail: "Reviewing, correcting, and teaching models. Being part of the tech change I promised my parents I would be part of, back in that museum in London.",
    },
    photo: "17-dataannotation.jpg",
  },
  {
    id: "today",
    title: "So here we are, today",
    when: "Today",
    place: "What comes next",
    body: "I am looking for my next opportunity to grow, and for someone to believe in me.",
    thought: "Ready for what’s next.",
    age: "adult",
    outfit: "sundress",
    activity: {
      x: 1120,
      y: 520,
      zoom: 2.2,
      label: "The signpost",
      detail: "From the girl in front of the TV to an engineer looking for her next team. If you are building something you believe in, I would love to hear about it.",
    },
    photo: "18-today.jpg",
    cta: { label: "Let’s connect", href: "/#contact" },
  },
];

const storyImages = import.meta.glob("../../public/images/story/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>;

export function storyImage(file: string): string | null {
  const base = file.replace(/\.[a-z]+$/i, "");
  const match = Object.entries(storyImages).find(([path]) => {
    const name = path.split("/").pop() ?? "";
    return name.replace(/\.[a-z]+$/i, "") === base;
  });
  return match ? match[1] : null;
}
