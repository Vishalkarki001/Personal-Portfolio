import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaInstagram, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import { EMAIL, LOCATION, SOCIAL_LINKS, whatsappLink } from "../data/site";
import { servicePath, services } from "../data/services";

const socials = [
  { icon: <FaGithub />, href: SOCIAL_LINKS.github, label: "GitHub" },
  { icon: <FaLinkedin />, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
  { icon: <FaInstagram />, href: SOCIAL_LINKS.instagram, label: "Instagram" },
  { icon: <FaWhatsapp />, href: whatsappLink(), label: "WhatsApp" },
  { icon: <FaXTwitter />, href: SOCIAL_LINKS.x, label: "X" },
];

const links = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
  { name: "All services", href: "/services" },
];

// Popular services get a permanent footer link on every page (internal linking for SEO).
const POPULAR = [
  "full-stack-developer", "react-developer", "nextjs-developer", "ai-web-app-development",
  "business-website-development", "saas-mvp-development", "pwa-development", "hire-remote-developer-india",
];

function Footer() {
  const year = new Date().getFullYear();
  const popular = POPULAR.map((slug) => services.find((s) => s.slug === slug)).filter(Boolean);

  return (
    <footer className="section-alt border-t border-black/[0.06] dark:border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <Link to="/" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Vishal Karki<span className="text-orange-500">.</span>
            </Link>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 max-w-sm">
              Freelance full-stack web developer building fast React, Next.js and Node.js products, business websites and AI-powered tools for clients worldwide.
            </p>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{LOCATION}</p>
            <a href={`mailto:${EMAIL}`} className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-orange-500">{EMAIL}</a>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid place-items-center w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:text-orange-500 hover:border-orange-400 hover:-translate-y-1 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Navigate</p>
            <ul className="mt-4 space-y-2">
              {links.map((l) => (
                <li key={l.name}>
                  <Link to={l.href} className="text-sm text-slate-600 dark:text-slate-400 hover:text-orange-500 transition-colors">{l.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Popular services</p>
            <ul className="mt-4 space-y-2">
              {popular.map((s) => (
                <li key={s.slug}>
                  <Link to={servicePath(s.slug)} className="text-sm text-slate-600 dark:text-slate-400 hover:text-orange-500 transition-colors">{s.short}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span>© {year} Vishal Karki. All rights reserved.</span>
          <span>Available for freelance and contract work worldwide.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
