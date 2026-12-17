import { skills } from "../data/site";
import { Reveal } from "./Reveal";
import { BugIcon, CloudIcon, CodeIcon, DatabaseIcon, SparkIcon } from "./icons";

const icons = {
  code: CodeIcon,
  bug: BugIcon,
  cloud: CloudIcon,
  database: DatabaseIcon,
  spark: SparkIcon,
} as const;

function SkillItem({
  title,
  items,
  icon,
}: {
  title: string;
  items: string;
  icon: keyof typeof icons;
}) {
  const Icon = icons[icon];
  return (
    <div className="mx-auto max-w-xs text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_-14px_rgba(90,40,70,0.55)] ring-1 ring-[#f3e4ea]">
        <Icon className="h-6 w-6 text-rose-deep" />
      </div>
      <h3 className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-rose-deep">
        {title}
      </h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-[#3a3344]">{items}</p>
    </div>
  );
}

export function Skills() {
  const leading = skills.slice(0, 4);
  const closing = skills[4];

  return (
    <section id="skills" className="scroll-mt-28 bg-white px-6 py-16 sm:px-8 sm:py-20 lg:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-5xl font-medium text-rose-deep sm:text-6xl">Skills</h2>
        <p className="mt-4 text-lg leading-relaxed text-[#3f3848]">
          The mix of tools and practices I use to build calm, reliable software.
        </p>
      </Reveal>

      <Reveal delay={80}>
      <ul className="mx-auto mt-14 grid max-w-6xl gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {leading.map((skill) => (
          <li key={skill.id}>
            <SkillItem title={skill.title} items={skill.items} icon={skill.icon} />
          </li>
        ))}
      </ul>

      {closing ? (
        <div className="mx-auto mt-12 max-w-xs">
          <SkillItem title={closing.title} items={closing.items} icon={closing.icon} />
        </div>
      ) : null}
      </Reveal>
    </section>
  );
}
