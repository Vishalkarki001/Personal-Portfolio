import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoIosMenu, IoMdClose } from "react-icons/io";
import { FiSun, FiMoon } from "react-icons/fi";
import useTheme from "./useTheme";
import { m } from "./motion";
import { useScroll, useMotionValueEvent } from "framer-motion";

// Sections on the home page (scroll-spy) + the services pages.
const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Services", id: "services" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

function Header() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const onServices = pathname.startsWith("/services");

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!onHome);
  const [active, setActive] = useState(onServices ? "services" : "home");
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Hide the bar while scrolling down, bring it back on the first scroll up.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (open) return setHidden(false);
    if (latest > prev && latest > 240) setHidden(true);
    else if (latest < prev - 2) setHidden(false);
  });

  useEffect(() => setMounted(true), []);

  // Stronger backdrop once the user scrolls (always on inner pages)
  useEffect(() => {
    const onScroll = () => setScrolled(!onHome || window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  // Scroll-spy on the home page only
  useEffect(() => {
    if (!onHome) {
      setActive(onServices ? "services" : "");
      return;
    }
    const sections = navItems.map((i) => document.getElementById(i.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome, onServices]);

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  const hrefFor = (id) => {
    if (id === "services" && !onHome) return "/services";
    return onHome ? `#${id}` : `/#${id}`;
  };

  const NavLink = ({ item, className, children }) =>
    onHome ? (
      <a href={hrefFor(item.id)} className={className} onClick={() => setOpen(false)}>{children}</a>
    ) : (
      <Link to={hrefFor(item.id)} className={className}>{children}</Link>
    );

  const ThemeButton = ({ className = "" }) => (
    <button
      onClick={toggleTheme}
      title="Toggle theme"
      aria-label="Toggle theme"
      className={`grid place-items-center rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-700 dark:text-orange-400 hover:text-orange-500 transition-colors ${className}`}
    >
      <m.span
        key={mounted ? theme : "ssr"}
        initial={mounted ? { rotate: -90, scale: 0.6, opacity: 0 } : false}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="grid place-items-center"
      >
        {mounted && theme === "dark" ? <FiSun /> : <FiMoon />}
      </m.span>
    </button>
  );

  const Logo = () => (
    <Link to="/" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
      Vishal Karki<span className="text-orange-500">.</span>
    </Link>
  );

  return (
    <m.header
      animate={{ y: hidden ? "-100%" : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-[#050507]/70 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4" aria-label="Main">
        <Logo />

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              item={item}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === item.id ? "text-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400"
              }`}
            >
              {active === item.id && (
                <m.span layoutId="nav-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} className="absolute inset-0 rounded-full bg-slate-900 dark:bg-white -z-0" />
              )}
              <span className="relative z-10">{item.name}</span>
            </NavLink>
          ))}
          <ThemeButton className="ml-3 w-10 h-10 text-lg" />
        </div>

        <div className="md:hidden flex items-center gap-3">
          <ThemeButton className="w-10 h-10 text-lg" />
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid place-items-center w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-800 dark:text-white text-2xl"
          >
            {open ? <IoMdClose /> : <IoIosMenu />}
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 bg-white/95 dark:bg-[#050507]/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              item={item}
              className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                active === item.id ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-700 dark:text-slate-200 hover:text-orange-500 hover:bg-slate-100 dark:hover:bg-white/5"
              }`}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </m.header>
  );
}

export default Header;
