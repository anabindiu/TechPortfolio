export type StoryChapter = {
  id: string;
  title: string;
  when: string;
  body: string;
  /** Drop a JPG, PNG, or WebP at public/images/story/ with this name to replace the drawing. */
  photo: string;
  cta?: { label: string; href: string };
};

export const storyChapters: StoryChapter[] = [
  {
    id: "animation",
    title: "Little Ana & Animation",
    when: "Romania",
    body: "I fell in love with animation and Disney movies when I was little. I would insist my parents let me use their computers so I could play the newest Disney and Barbie games. I remember thinking: whoever gets to build these must be so cool.",
    photo: "01-animation.jpg",
  },
  {
    id: "math",
    title: "The Safe Path & Loving Math",
    when: "Grades 1–12, Romania",
    body: "I set tech and animation aside and told my parents I would become a doctor. I still loved computers and logic, and I liked solving the hard math problems from Romanian school just for fun.",
    photo: "02-math.jpg",
  },
  {
    id: "london",
    title: "London Museums",
    when: "2010",
    body: "My sister, my parents, and I went to London. We saw the Victoria & Albert, the Natural History Museum, and my favorite, the Science Museum. I stopped at every interactive screen, amazed at how fast technology was growing, and I told my parents: I will work on this one day. I will be part of tech change.",
    photo: "03-london.jpg",
  },
  {
    id: "canada",
    title: "Moving to Canada",
    when: "2014",
    body: "We moved from Romania to Canada. Lake Louise was beautiful. I loved it, and I also felt far from home, a little lost in who I was.",
    photo: "04-canada.jpg",
  },
  {
    id: "mru",
    title: "Pre-Med & Chemistry at MRU",
    when: "2018",
    body: "I took the med-option classes in high school because medicine felt smart and stable. I started a chemistry degree at Mount Royal University, and I didn’t feel I belonged. I felt called toward something bigger. My cousin was in computer science, and friends encouraged me to switch. I knew I could still take the MCAT later if I needed to.",
    photo: "05-mru.jpg",
  },
  {
    id: "ucalgary",
    title: "First Year CS at U of Calgary",
    when: "University of Calgary",
    body: "I switched into computer science at the University of Calgary. I was one of only four girls in my classes. Impostor syndrome was heavy, and I felt behind. That first year was brutal, and I pushed through it.",
    photo: "06-ucalgary.jpg",
  },
  {
    id: "click",
    title: "The Click & the Online Era",
    when: "Second year · COVID",
    body: "In second year it clicked. I started to understand how computers work, and coding felt creative and fun. Then COVID moved classes online. Saving the transit time helped me grow faster. Losing the human connection, and the chance to network, was hard.",
    photo: "07-click.jpg",
  },
  {
    id: "graduation",
    title: "Graduation, Atari 2600 & iMirrors",
    when: "2023",
    body: "I graduated in 2023, excited to start in tech. That summer I was a research assistant, reverse-engineering Atari 2600 games with a professor. Then I joined NOBAL Technologies and helped build iMirrors for hotels and fashion companies, until the startup closed.",
    photo: "08-graduation.jpg",
  },
  {
    id: "marsworx",
    title: "MARSworx & DataAnnotation",
    when: "After graduation",
    body: "At MARSworx I finally felt seen for my potential, and I loved the team. They no longer needed juniors, and they wanted me to keep growing. After that I became an AI trainer at DataAnnotation. I have loved the work. Freelance is not the most stable way to do it.",
    photo: "09-marsworx.jpg",
  },
  {
    id: "today",
    title: "Today — Looking for What’s Next",
    when: "Now",
    body: "I am looking for the next place to grow, and for someone who will believe in me.",
    photo: "10-today.jpg",
    cta: { label: "Let’s Connect", href: "/#contact" },
  },
];

const storyImages = import.meta.glob("../../public/images/story/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>;

export function storyImage(file: string): string | null {
  const match = Object.entries(storyImages).find(([path]) => path.endsWith(`/${file}`));
  return match ? match[1] : null;
}
