import { useEffect, useRef, useState } from "react";
import {
  LazyMotion, MotionConfig, domMax, m, useMotionValue, useSpring, useReducedMotion, useScroll, useTransform,
} from "framer-motion";

export { m, useReducedMotion };

/** Loads Framer Motion features lazily and respects "reduce motion" OS settings. */
export function MotionProvider({ children }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" };

/** Fade + slide up when scrolled into view. Drop-in for the old <Reveal>. */
export function FadeUp({ children, delay = 0, y = 24, className = "", as = "div", duration = 0.7, ...rest }) {
  const Tag = m[as] || m.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export const fadeUpItem = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Container whose children (<Item>) animate in one after another. */
export function Stagger({ children, className = "", stagger = 0.08, delay = 0, as = "div", ...rest }) {
  const Tag = m[as] || m.div;
  return (
    <Tag
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Item({ children, className = "", as = "div", ...rest }) {
  const Tag = m[as] || m.div;
  return (
    <Tag variants={fadeUpItem} className={className} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Word-by-word reveal for headings. Pure CSS keyframes (see .word-in in index.css),
 * so it plays as soon as the pre-rendered HTML paints, without waiting for JS.
 */
export function TextReveal({ text, className = "", delay = 0, as = "h1", accent = [], stagger = 0.06 }) {
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
            <span
              className={`word-in inline-block ${accent.includes(w.replace(/[^\w&.]/g, "")) ? "text-gradient" : ""}`}
              style={{ "--d": `${delay + i * stagger}s` }}
            >
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** True on devices with a mouse/trackpad (not touch). Always false during SSR + first paint. */
export function usePointerFine() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

/** Buttons that gently follow the cursor. No-op on touch devices / reduced motion. */
export function Magnetic({ children, strength = 0.3, className = "" }) {
  const ref = useRef(null);
  const fine = usePointerFine();
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });
  const enabled = fine && !reduce;

  const onMove = (e) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <m.div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} style={{ x: sx, y: sy }} className={`inline-block ${className}`}>
      {children}
    </m.div>
  );
}

/** 3D tilt that follows the cursor. Transform-only, so it stays cheap. */
export function Tilt({ children, className = "", max = 8, scale = 1.02, style }) {
  const ref = useRef(null);
  const fine = usePointerFine();
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const [hover, setHover] = useState(false);
  const enabled = fine && !reduce;

  const onMove = (e) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const onLeave = () => { rx.set(0); ry.set(0); setHover(false); };

  return (
    <m.div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={() => enabled && setHover(true)}
      onPointerLeave={onLeave}
      animate={{ scale: hover ? scale : 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000, transformStyle: "preserve-3d", ...style }}
      className={className}
    >
      {children}
    </m.div>
  );
}

/** Soft glow that follows the cursor inside a section (desktop only). */
export function CursorGlow({ className = "" }) {
  const fine = usePointerFine();
  const reduce = useReducedMotion();
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const sx = useSpring(x, { stiffness: 80, damping: 20 });
  const sy = useSpring(y, { stiffness: 80, damping: 20 });
  const ref = useRef(null);

  useEffect(() => {
    if (!fine || reduce) return;
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const move = (e) => {
      const r = parent.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    };
    parent.addEventListener("pointermove", move, { passive: true });
    return () => parent.removeEventListener("pointermove", move);
  }, [fine, reduce, x, y]);

  return (
    <m.div
      ref={ref}
      aria-hidden="true"
      style={{ x: sx, y: sy, opacity: fine && !reduce ? 1 : 0 }}
      className={`pointer-events-none absolute -top-40 -left-40 w-80 h-80 rounded-full bg-orange-500/20 dark:bg-orange-500/15 blur-[90px] ${className}`}
    />
  );
}

/* ───────────────────────── scroll-driven extras ───────────────────────── */

/** Cards inside this grid get a soft radial glow that follows the cursor (.spotlight-card). */
export function SpotlightGrid({ children, className = "", as = "div", ...rest }) {
  const ref = useRef(null);
  const fine = usePointerFine();
  const frame = useRef(0);
  const onMove = (e) => {
    if (!fine || !ref.current) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      ref.current?.querySelectorAll(".spotlight-card").forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${clientX - r.left}px`);
        card.style.setProperty("--my", `${clientY - r.top}px`);
      });
    });
  };
  const Tag = as;
  return (
    <Tag ref={ref} onPointerMove={onMove} className={`spotlight-grid ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/** Moves children slightly against the scroll direction while they pass through the viewport. */
export function Parallax({ children, className = "", range = 24, style }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);
  return (
    <m.div ref={ref} style={{ y: reduce ? 0 : y, ...style }} className={className}>
      {children}
    </m.div>
  );
}

/** Thin progress bar at the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400"
    />
  );
}
