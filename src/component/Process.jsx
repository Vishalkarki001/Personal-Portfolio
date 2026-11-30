import { useRef } from "react";
import { useScroll, useSpring } from "framer-motion";
import { FiMessageCircle, FiFileText, FiLayers, FiSend, FiLifeBuoy } from "react-icons/fi";
import { FadeUp, Item, Stagger, m } from "./motion";
import { DEFAULT_PROCESS } from "../data/services";

const icons = [FiMessageCircle, FiFileText, FiLayers, FiSend, FiLifeBuoy];

/** "How I work" timeline. The centre line fills as you scroll through the steps. */
export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 20, restDelta: 0.001 });

  return (
    <section id="process" className="relative py-24">
      <div className="max-w-5xl mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <p className="text-sm font-semibold text-orange-500">How I work</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            From first call to launch
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            A simple, predictable process. You always know what&apos;s happening, what it costs and what comes next.
          </p>
        </FadeUp>

        <div ref={ref} className="relative">
          {/* track + animated fill */}
          <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-white/10" aria-hidden="true" />
          <m.div
            style={{ scaleY }}
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-orange-400 via-orange-500 to-amber-500"
          />

          <Stagger as="ol" className="space-y-10" stagger={0.1}>
            {DEFAULT_PROCESS.map((step, i) => {
              const Icon = icons[i] || FiLayers;
              const left = i % 2 === 0;
              return (
                <Item as="li" key={step.title} className="relative md:grid md:grid-cols-2 md:gap-12 items-center">
                  {/* node */}
                  <span className="absolute left-5 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-white dark:bg-[#0b0b0d] border-2 border-orange-500 text-orange-500 z-10">
                    <Icon />
                  </span>
                  <div className={`ml-14 md:ml-0 ${left ? "md:pr-6 md:text-right" : "md:col-start-2 md:pl-6"}`}>
                    <div className="card-surface rounded-3xl p-6 inline-block w-full md:w-auto md:max-w-md text-left">
                      <span className="text-xs font-semibold text-orange-500">STEP {String(i + 1).padStart(2, "0")}</span>
                      <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.text}</p>
                    </div>
                  </div>
                </Item>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
