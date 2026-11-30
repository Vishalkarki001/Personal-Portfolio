import repup from "../assets/repup.jpg";
import jarvis from "../assets/jarvis.jpg";
import gitascroll from "../assets/gitascroll.jpg";
import agrogrow from "../assets/agrow.jpg";
import agrogreenvibe from "../assets/agrovibe.jpg";
import books from "../assets/books.jpg";
import blog from "../assets/blog.jpg";
import weather from "../assets/weather.jpg";
import portfolio from "../assets/portfolio.jpg";

/**
 * All projects shown on the home page and reused as "related work" on the
 * service landing pages. Order = display order. `slug` is only used for
 * matching from services.js.
 */
export const projects = [
  {
    slug: "repup",
    title: "RepUp — Gym Workout & Running Tracker",
    tagline: "Free, offline-first fitness PWA with cloud sync",
    description:
      "A production fitness app used in the gym: plan your week, log every set as kg × reps, see what you lifted last time and get a progressive-overload target for today. Running mode tracks GPS distance, pace, km splits and route maps. Includes a food tracker with barcode scanning, PR detection, progress charts, PDF export, web push reminders, an admin panel and 30+ SEO landing pages. Installable PWA that works fully offline and syncs to Supabase with row-level security.",
    highlights: [
      "Offline-first sync engine with soft deletes and conflict-safe merges",
      "Email, password and Google auth with Supabase Row Level Security",
      "GPS run tracking with pace, splits, voice cues and OpenStreetMap routes",
      "30+ programmatic SEO pages, sitemap, robots and llms.txt",
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "shadcn/ui", "Supabase", "PostgreSQL", "PWA", "Claude API"],
    image: repup,
    link: "https://github.com/Vishalkarki001/RepUp",
    live: "https://getrepup.vercel.app",
    featured: true,
  },
  {
    slug: "jarvis",
    title: "Jarvis — Enterprise Project Management & AI Operations Platform",
    tagline: "AI document intelligence for an enterprise client",
    description:
      "Enterprise-grade platform featuring a complete project management system, AI-powered document intelligence, contract clause extraction, automated data analysis pipelines, AI-generated process maps, workflow automation, compliance reporting and executive dashboards. Combines several business systems into one end-to-end solution for complex workflows.",
    highlights: [
      "Claude-powered clause extraction and process-map generation",
      "Multi-level process documentation (strategic to execution)",
      "Role-based admin, alerts inbox and executive dashboards",
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Claude AI"],
    image: jarvis,
    link: "https://github.com/thestemmlergroup/jarvis_rcsa",
    live: "https://jarvis-rcsa.up.railway.app",
    featured: true,
  },
  {
    slug: "gita-scroll",
    title: "Gita Scroll — Bhagavad Gita, Read Like Reels",
    tagline: "Bilingual spiritual app with AI guidance and 1,400+ SEO pages",
    description:
      "A full-stack web app that makes the Bhagavad Gita easy to read daily: all 18 chapters and 701 shloks in a full-screen reel feed, each with a simple meaning and a lesson for today. Switch the whole app between English and Hindi, pick shloks by mood (stress, anger, fear, focus and more), ask questions to \"Ask the Gita\" powered by Claude, listen to verses, keep a daily streak and share 1080×1920 story cards to WhatsApp. A public, search-indexed Gita library of 1,462 pages (chapters, verses, topics) drives organic traffic, while the member app syncs progress across devices.",
    highlights: [
      "Reel-style feed for 701 shloks with English and Hindi meanings and lessons",
      "\"Ask the Gita\" AI assistant with saved conversations and safety guardrails",
      "1,462 statically generated SEO pages with sitemap, structured data and llms.txt",
      "Supabase auth (email + Google), Row Level Security, admin panel, installable PWA",
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "shadcn/ui", "Supabase", "PostgreSQL", "Claude API", "PWA"],
    image: gitascroll,
    link: "https://github.com/Vishalkarki001/gita-scroll",
    live: "https://gitascroll.vercel.app",
    featured: true,
  },
  {
    slug: "agrogrow",
    title: "AgroGrow",
    tagline: "Agriculture information portal",
    description:
      "India's trusted agriculture portal — modern farming techniques, government schemes, live mandi prices and weather updates, all in one place to help farmers grow smart and earn big.",
    technologies: ["React", "Tailwind", "REST APIs", "Vercel"],
    image: agrogrow,
    link: "https://github.com/Vishalkarki001/agrogrow",
    live: "https://agrogrow.vercel.app/",
    featured: true,
  },
  {
    slug: "agrogreenvibe",
    title: "Agro Greenvibe",
    tagline: "Business website for a landscaping company",
    description:
      "A professional landscaping company website — design, build and maintain beautiful green spaces: landscaping, terrace gardens, parks and ponds, with service showcase and quote requests.",
    technologies: ["React", "Tailwind", "Framer Motion"],
    image: agrogreenvibe,
    link: "https://github.com/Vishalkarki001/agrogreenvibe",
    live: "https://www.agrogreenvibeindia.com/",
    featured: true,
  },
  {
    slug: "books-store",
    title: "Books Store",
    tagline: "Full-stack e-commerce starter",
    description:
      "A full-stack online bookstore — user auth with OTP login, search, and full CRUD for books, all backed by a database.",
    technologies: ["React", "Node.js", "MongoDB", "Tailwind"],
    image: books,
    link: "https://github.com/Vishalkarki001/Books_Store",
  },
  {
    slug: "blog",
    title: "Blog Website",
    tagline: "Content platform",
    description:
      "A clean blogging platform for creating, editing and sharing content with a sleek, user-friendly interface.",
    technologies: ["React", "JavaScript", "Tailwind"],
    image: blog,
    link: "https://github.com/Vishalkarki001/Notes-making",
  },
  {
    slug: "weather",
    title: "Weather Forecasting",
    tagline: "API-driven web app",
    description:
      "A real-time weather app to check live updates and forecasts for any city across the globe.",
    technologies: ["React", "OpenWeather API", "Tailwind"],
    image: weather,
    link: "https://github.com/Vishalkarki001/Weather-forecasting-website",
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio",
    tagline: "This site",
    description:
      "A modern portfolio to showcase projects, skills and achievements with light/dark mode, smooth animations and pre-rendered SEO landing pages.",
    technologies: ["React", "Vite", "Tailwind"],
    image: portfolio,
    link: "https://github.com/Vishalkarki001/Personal-Portfolio",
    live: "https://vishalkarki001.vercel.app",
  },
];

export const projectBySlug = (slug) => projects.find((p) => p.slug === slug);
