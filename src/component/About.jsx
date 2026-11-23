import { useEffect, useState } from "react";
import { FiMapPin, FiClock, FiCode, FiBriefcase, FiAward, FiCheck } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";
import { Stagger, Item, FadeUp } from "./motion";
import Counter from "./Counter";
import aboutPhoto from "../assets/about.jpg";

const stats = [
  { icon: <FiCode />, value: 10, suffix: "+", label: "Projects shipped" },
  { icon: <FiBriefcase />, value: 2, suffix: "+", label: "Years coding" },
  { icon: <FiAward />, value: 15, suffix: "+", label: "Technologies" },
];

const principles = [
  "Fixed quote before work starts",
  "Weekly demo on a live link",
  "You own the code and the accounts",
  "Replies within one business day",
];

/** Live clock in IST. Renders a placeholder on the server so hydration matches. */
function IstClock() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "--:--"}</span>;
}

const tile = "card-surface rounded-3xl p-6 sm:p-7 relative overflow-hidden group";

function About() {
  return (
    <section id="about" className="relative py-24 section-alt">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-14">
          <p className="text-sm font-semibold text-orange-500">Get to know me</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            About Me
          </h2>
        </FadeUp>

        <Stagger className="grid gap-5 md:grid-cols-6 md:auto-rows-[minmax(150px,auto)]" stagger={0.07}>
          {/* Photo */}
          <Item className={`${tile} p-0 md:col-span-2 md:row-span-2 min-h-[320px]`}>
            <img
              src={aboutPhoto}
              alt="Vishal Karki"
              width={1000}
              height={1000}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/70 to-transparent text-white">
              <p className="font-bold">Vishal Karki</p>
              <p className="text-sm text-white/80">Full-stack developer · Almora, India</p>
            </div>
          </Item>

          {/* Story */}
          <Item className={`${tile} md:col-span-4`}>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              From the Himalayan foothills, building for teams everywhere.
            </h3>
            <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">
              I&apos;m Vishal, a full-stack developer who likes shipping real products, not just demos. I built
              <strong className="text-slate-900 dark:text-white"> RepUp</strong>, a fitness app people use in the gym every day, and worked on
              <strong className="text-slate-900 dark:text-white"> Jarvis</strong>, an enterprise AI platform that reads contracts and maps business processes.
            </p>
            <p className="mt-3 text-slate-600 dark:text-slate-400 leading-relaxed">
              My stack is React, Next.js, Node.js, PostgreSQL and Supabase, with Claude for AI features. I care about fast pages,
              clean interfaces and code your next developer will thank you for.
            </p>
          </Item>

          {/* Location + time */}
          <Item className={`${tile} md:col-span-2`}>
            <div className="flex items-start justify-between">
              <div className="grid place-items-center w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 text-xl"><FiMapPin /></div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-500/10 text-green-600 dark:text-green-400">Open to work</span>
            </div>
            <p className="mt-4 font-bold text-slate-900 dark:text-white">Almora, Uttarakhand, India</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
              <FiClock /> Local time <IstClock /> IST
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Overlap with US mornings and the full UK / EU day</p>
          </Item>

          {/* Education */}
          <Item className={`${tile} md:col-span-2`}>
            <div className="grid place-items-center w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 text-xl"><FaGraduationCap /></div>
            <p className="mt-4 font-bold text-slate-900 dark:text-white">BCA, Computer Applications</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Dev Bhoomi Uttarakhand University, Dehradun</p>
            <p className="mt-1 text-xs text-slate-500">2022 — 2025</p>
          </Item>

          {/* Stats */}
          <Item className={`${tile} md:col-span-3`}>
            <div className="grid grid-cols-3 gap-4 h-full items-center">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="grid place-items-center text-orange-500 text-xl mb-1">{s.icon}</div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white"><Counter value={s.value} suffix={s.suffix} /></div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{s.label}</div>
                </div>
              ))}
            </div>
          </Item>

          {/* How I work */}
          <Item className={`${tile} md:col-span-3`}>
            <p className="text-xs font-semibold text-orange-500">How I work</p>
            <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {principles.map((p) => (
                <li key={p} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="mt-0.5 grid place-items-center w-5 h-5 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 shrink-0"><FiCheck /></span>
                  {p}
                </li>
              ))}
            </ul>
          </Item>

        </Stagger>
      </div>
    </section>
  );
}

export default About;
