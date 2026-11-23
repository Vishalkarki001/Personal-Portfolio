import {
  SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs,
  SiMongodb, SiPostgresql, SiPrisma, SiFirebase, SiVercel, SiSupabase, SiVite, SiGit, SiDocker, SiFramer,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { FadeUp, Stagger, Item } from "./motion";

// color = brand colour. adaptive = logo is black/white, so follow the theme.
const skills = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, adaptive: true },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Prisma", icon: SiPrisma, adaptive: true },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "AWS", icon: FaAws, adaptive: true },
  { name: "Vercel", icon: SiVercel, adaptive: true },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: SiCss3, color: "#1572B6" },
];

const marqueeExtra = [
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Framer Motion", icon: SiFramer, adaptive: true },
];

function Logo({ icon: Icon, name, color, adaptive, size = "text-2xl" }) {
  return (
    <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#f5f5f7] dark:bg-white/[0.06] text-sm font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
      <Icon aria-hidden="true" className={`${size} ${adaptive ? "text-slate-900 dark:text-white" : ""}`} style={adaptive ? undefined : { color }} />
      {name}
    </span>
  );
}

function MarqueeRow({ items, reverse = false, duration = 40 }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`} style={{ "--duration": `${duration}s` }}>
        {doubled.map((s, i) => (
          <Logo key={`${s.name}-${i}`} {...s} />
        ))}
      </div>
    </div>
  );
}

const groups = [
  { title: "Front-end", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"] },
  { title: "Back-end & data", items: ["Node.js", "PostgreSQL", "Supabase", "MongoDB", "Prisma", "Firebase"] },
  { title: "Tools & platforms", items: ["Vercel", "AWS", "Git", "Docker", "Vite", "Framer Motion"] },
];

function Skills() {
  const all = [...skills, ...marqueeExtra];
  const byName = Object.fromEntries(all.map((s) => [s.name, s]));
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-12">
          <p className="text-sm font-semibold text-orange-500">What I work with</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">Skills</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            A focused, modern stack. Chosen for speed, reliability and easy hand-over.
          </p>
        </FadeUp>
      </div>

      {/* Infinite logo marquee (CSS transform animation, GPU friendly) */}
      <FadeUp className="space-y-4 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <MarqueeRow items={all.slice(0, 10)} duration={45} />
        <MarqueeRow items={all.slice(9)} reverse duration={50} />
      </FadeUp>

      <div className="max-w-5xl mx-auto px-6 mt-16">
        <Stagger className="grid gap-10 sm:grid-cols-3" stagger={0.08}>
          {groups.map((g) => (
            <Item key={g.title}>
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">{g.title}</h3>
              <ul className="mt-4 space-y-3">
                {g.items.map((name) => {
                  const s = byName[name];
                  if (!s) return null;
                  const Icon = s.icon;
                  return (
                    <li key={name} className="flex items-center gap-3 text-slate-900 dark:text-white font-medium">
                      <Icon aria-hidden="true" className={`text-xl ${s.adaptive ? "text-slate-900 dark:text-white" : ""}`} style={s.adaptive ? undefined : { color: s.color }} />
                      {name}
                    </li>
                  );
                })}
              </ul>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export default Skills;
