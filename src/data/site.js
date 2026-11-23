// Single place for everything about *you* that the site, the SEO tags and the
// landing pages reuse. Edit here, it updates everywhere.

export const SITE_URL = "https://vishalkarki001.vercel.app";
export const SITE_NAME = "Vishal Karki";
export const JOB_TITLE = "Freelance Full-Stack Web Developer";
export const TAGLINE =
  "React, Next.js and Node.js developer building fast web apps, business websites and AI-powered tools for clients worldwide.";

export const EMAIL = "vishalkarki001@gmail.com";
// Country code + number, no "+" or spaces.
export const WHATSAPP_NUMBER = "916397735548";
// Optional: paste a Cal.com / Calendly link to show a "Book a call" button everywhere.
export const CALENDAR_URL = "";

export const LOCATION = "Almora, Uttarakhand, India";
export const TIMEZONE = "IST (UTC+5:30)";
export const AVAILABILITY_NOTE = "Overlap with US, UK and EU working hours";

export const SOCIAL_LINKS = {
  github: "https://github.com/Vishalkarki001",
  linkedin: "https://www.linkedin.com/in/vishal-karki-3393b22b3/",
  instagram: "https://www.instagram.com/_vishal_karki/",
  x: "https://x.com/",
};

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mailtoLink = (subject) =>
  `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
