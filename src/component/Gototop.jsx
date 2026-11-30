import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";
import { useScroll, useSpring, useTransform } from "framer-motion";
import { m } from "./motion";

const R = 20;
const C = 2 * Math.PI * R;

/** Back-to-top button with a ring that fills as you scroll. */
function Gototop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const dashOffset = useTransform(progress, (p) => C * (1 - p));

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

  return (
    <m.button
      onClick={scrollTop}
      aria-label="Back to top"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className={`fixed bottom-6 right-6 z-50 grid place-items-center w-12 h-12 rounded-full bg-white dark:bg-[#0b0b0d] text-orange-500 border border-slate-200 dark:border-white/10 shadow-lg transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <svg className="absolute inset-0 -rotate-90" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r={R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2.5" />
        <m.circle cx="24" cy="24" r={R} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} style={{ strokeDashoffset: dashOffset }} />
      </svg>
      <FaArrowUp className="relative" />
    </m.button>
  );
}

export default Gototop;
