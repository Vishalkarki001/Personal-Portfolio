import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa6";
import { FiArrowRight, FiCalendar, FiMail } from "react-icons/fi";
import { Magnetic } from "./motion";
import { CALENDAR_URL, EMAIL, mailtoLink, whatsappLink } from "../data/site";

/**
 * The three ways a client can reach out, reused on every service page.
 * `topic` is dropped into the WhatsApp / email prefill so you know which
 * page the lead came from.
 */
export default function Cta({ topic, align = "start", size = "md", light = false }) {
  const pad = size === "lg" ? "px-7 py-3.5 text-base" : "px-6 py-3 text-sm";
  const justify = align === "center" ? "justify-center" : "justify-center md:justify-start";
  const primary = light
    ? "bg-white text-slate-900 hover:bg-slate-100"
    : "bg-slate-900 hover:bg-slate-700 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200";
  const secondary = light
    ? "border-white/50 text-white hover:bg-white/10"
    : "border-slate-300 dark:border-white/15 text-slate-800 dark:text-white hover:border-slate-900 dark:hover:border-white";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${justify}`}>
      <Magnetic>
        <a
          href={whatsappLink(`Hi Vishal, I'm interested in ${topic}. Can we talk?`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-full font-semibold transition-colors ${primary} ${pad}`}
        >
          <FaWhatsapp className="text-lg" /> Chat on WhatsApp
        </a>
      </Magnetic>
      <Magnetic>
        {CALENDAR_URL ? (
          <a
            href={CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full border font-semibold transition-colors ${secondary} ${pad}`}
          >
            <FiCalendar /> Book a 15-min call
          </a>
        ) : (
          <Link
            to="/#contact"
            className={`group inline-flex items-center gap-2 rounded-full border font-semibold transition-colors ${secondary} ${pad}`}
          >
            Get a free quote <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </Magnetic>
      <a
        href={mailtoLink(`Project enquiry: ${topic}`)}
        className={`inline-flex items-center gap-2 font-medium text-sm ${light ? "text-white/80 hover:text-white" : "text-slate-500 dark:text-slate-400 hover:text-orange-500"} transition-colors`}
      >
        <FiMail /> {EMAIL}
      </a>
    </div>
  );
}
