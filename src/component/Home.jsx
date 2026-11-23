import { FaLinkedin, FaInstagram, FaXTwitter, FaGithub, FaWhatsapp } from "react-icons/fa6";
import { FiArrowRight, FiDownload, FiArrowDown } from "react-icons/fi";
import profilePic from "../assets/pic.jpeg";
import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { m, TextReveal, Magnetic, Tilt, CursorGlow, useReducedMotion } from "./motion";
import { SOCIAL_LINKS, whatsappLink } from "../data/site";

const socials = [
  { icon: <FaGithub />, href: SOCIAL_LINKS.github, label: "GitHub" },
  { icon: <FaLinkedin />, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
  { icon: <FaInstagram />, href: SOCIAL_LINKS.instagram, label: "Instagram" },
  { icon: <FaWhatsapp />, href: whatsappLink("Hi Vishal, I found your portfolio and want to discuss a project."), label: "WhatsApp" },
  { icon: <FaXTwitter />, href: SOCIAL_LINKS.x, label: "X" },
];

export default function Home() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <section ref={ref} id="home" className="relative overflow-hidden min-h-screen flex items-center pt-28 pb-20">
      <CursorGlow />

      <m.div style={reduce ? undefined : { y, opacity, scale }} className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <span
              className="anim-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-[#f5f5f7] dark:bg-white/[0.06] text-slate-600 dark:text-slate-300"
            >
              <span className="inline-flex w-2 h-2 rounded-full bg-green-500" />
              Available for freelance work · Remote worldwide
            </span>

            <TextReveal
              as="h1"
              text="Hi, I'm Vishal Karki"
              accent={["Vishal", "Karki"]}
              delay={0.15}
              className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white"
            />

            <p className="anim-up mt-4 text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200" style={{ "--d": "0.45s" }}>
              Full-stack developer. <span className="text-slate-500 dark:text-slate-400">React, Next.js, Node.js &amp; AI.</span>
            </p>

            <p className="anim-up mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-xl mx-auto md:mx-0" style={{ "--d": "0.55s" }}>
              Freelance full-stack developer from India working with startups and businesses worldwide.
              I build fast React &amp; Next.js apps, Node.js backends, business websites and AI-powered tools,
              on fixed quotes with weekly demos.
            </p>

            <div className="anim-up mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4" style={{ "--d": "0.65s" }}>
              <Magnetic>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-700 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 font-semibold transition-colors"
                >
                  Start a project <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="/Vishal_Karki_Resume.pdf"
                  download
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-white/15 text-slate-800 dark:text-white font-semibold hover:border-slate-900 dark:hover:border-white transition-colors"
                >
                  Download CV <FiDownload className="transition-transform group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
            </div>

            <div className="mt-8 flex items-center justify-center md:justify-start gap-3">
              {socials.map((s, i) => (
                <m.a
                  key={s.label}
                  style={{ "--d": `${0.8 + i * 0.06}s` }}
                  whileHover={{ y: -3 }}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="anim-up grid place-items-center w-11 h-11 rounded-full bg-[#f5f5f7] dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 text-lg hover:text-orange-500 transition-colors"
                >
                  {s.icon}
                </m.a>
              ))}
            </div>
          </div>

          {/* Right: photo */}
          <div className="anim-in order-1 md:order-2 flex justify-center" style={{ "--d": "0.15s" }}>
            <Tilt max={5} scale={1.02} className="relative">
              <div className="absolute -inset-10 rounded-full bg-orange-500/15 dark:bg-orange-500/10 blur-3xl" />

              <div className="relative">
                <div className="rounded-full shadow-2xl shadow-black/10 dark:shadow-black/40">
                  <img
                    src={profilePic}
                    alt="Vishal Karki, freelance full-stack web developer"
                    width={320}
                    height={320}
                    // React 18 passes unknown lowercase attributes straight to the DOM; this is the valid HTML spelling.
                    // eslint-disable-next-line react/no-unknown-property
                    fetchpriority="high"
                    decoding="async"
                    className="w-64 h-64 sm:w-80 sm:h-80 rounded-full object-cover"
                  />
                </div>
              </div>

            </Tilt>
          </div>
        </div>
      </m.div>

      {/* Scroll cue */}
      <m.a
        href="#about"
        aria-label="Scroll to about section"
        style={{ "--d": "1.4s" }}
        className="anim-up hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium tracking-widest uppercase text-slate-400 hover:text-orange-500 transition-colors"
      >
        Scroll
        <m.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
          <FiArrowDown />
        </m.span>
      </m.a>
    </section>
  );
}
