import { useState } from "react";
import { toast } from "react-hot-toast";
import { useForm } from "react-hook-form";
import { FiMail, FiMapPin, FiSend, FiClock, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa6";
import { FadeUp, Magnetic, m } from "./motion";
import { EMAIL, LOCATION, SOCIAL_LINKS, mailtoLink, whatsappLink } from "../data/site";

const FORM_ENDPOINT = "https://getform.io/f/wbrkddza";

const inputClass =
  "w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500/60 focus:border-transparent transition";

const channels = [
  { icon: <FaWhatsapp />, label: "WhatsApp", value: "Fastest reply", href: whatsappLink("Hi Vishal, I'd like to discuss a project."), accent: "text-green-500 bg-green-500/10" },
  { icon: <FiMail />, label: "Email", value: EMAIL, href: mailtoLink("Project enquiry"), accent: "text-orange-500 bg-orange-500/10" },
  { icon: <FaLinkedin />, label: "LinkedIn", value: "Connect with me", href: SOCIAL_LINKS.linkedin, accent: "text-sky-500 bg-sky-500/10" },
  { icon: <FaGithub />, label: "GitHub", value: "See the code", href: SOCIAL_LINKS.github, accent: "text-slate-700 dark:text-white bg-slate-500/10" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    // Honeypot: bots fill hidden fields, humans don't.
    if (data._gotcha) return;
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name.trim().slice(0, 100),
          email: data.email.trim().slice(0, 150),
          message: data.message.trim().slice(0, 3000),
          source: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });
      if (!res.ok) throw new Error(`Form submit failed: ${res.status}`);
      toast.success("Your message has been sent!");
      setSent(true);
      reset();
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please email me directly.");
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <p className="text-sm font-semibold text-orange-500">Let&apos;s talk</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Have a project in mind?
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Tell me what you&apos;re building. You&apos;ll get a reply within one business day and a free quote within 48 hours.
          </p>
        </FadeUp>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 items-stretch">
          {/* Left: channels */}
          <FadeUp className="flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {channels.map((c) => (
                <m.a
                  key={c.label}
                  whileHover={{ y: -4 }}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface rounded-3xl p-5 flex items-center gap-4 hover:border-orange-400/60 transition-colors"
                >
                  <span className={`grid place-items-center w-11 h-11 rounded-xl text-xl shrink-0 ${c.accent}`}>{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">{c.label}</span>
                    <span className="block font-semibold text-slate-900 dark:text-white truncate">{c.value}</span>
                  </span>
                </m.a>
              ))}
            </div>

            <div className="card-surface rounded-3xl p-6 flex-1 relative overflow-hidden">
              <div className="relative">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white"><FiMapPin className="text-orange-500" /> {LOCATION}</p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"><FiClock className="text-orange-500" /> IST (UTC+5:30), overlap with US, UK and EU hours</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {["Fixed quote within 48 hours", "Weekly demos on a live link", "You own the code and accounts", "NDA on request"].map((t) => (
                    <li key={t} className="flex gap-2"><FiCheckCircle className="mt-0.5 text-green-500 shrink-0" /> {t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeUp>

          {/* Right: form */}
          <FadeUp delay={0.1}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="card-surface rounded-3xl p-8 h-full flex flex-col relative overflow-hidden">
              {sent && (
                <m.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-10 grid place-items-center bg-white/95 dark:bg-[#050507]/90 text-center p-8"
                >
                  <div>
                    <m.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }} className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-green-500/10 text-green-500 text-3xl">
                      <FiCheckCircle />
                    </m.div>
                    <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Message sent</h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">Thanks! I&apos;ll reply within one business day.</p>
                    <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-orange-500 hover:text-orange-600">Send another</button>
                  </div>
                </m.div>
              )}

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Send me a message</h3>

              {/* Honeypot (hidden from humans, visible to bots) */}
              <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("_gotcha")} />

              <div className="mb-4">
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full name</label>
                <input
                  id="contact-name"
                  autoComplete="name"
                  maxLength={100}
                  {...register("name", { required: "Please enter your name", minLength: { value: 2, message: "Name is too short" } })}
                  className={inputClass}
                  placeholder="Your name"
                />
                {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
              </div>

              <div className="mb-4">
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  maxLength={150}
                  {...register("email", {
                    required: "Please enter your email",
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: "Please enter a valid email" },
                  })}
                  className={inputClass}
                  placeholder="you@company.com"
                />
                {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
              </div>

              <div className="mb-6 flex-1 flex flex-col">
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Project details</label>
                <textarea
                  id="contact-message"
                  rows={5}
                  maxLength={3000}
                  {...register("message", { required: "Tell me a little about the project", minLength: { value: 10, message: "A few more words would help" } })}
                  className={`${inputClass} resize-none flex-1`}
                  placeholder="What are you building, what's the timeline, and what does success look like?"
                />
                {errors.message && <span className="text-red-500 text-sm">{errors.message.message}</span>}
              </div>

              <Magnetic className="w-full" strength={0.15}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center justify-center gap-2 w-full rounded-xl bg-slate-900 hover:bg-slate-700 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 disabled:opacity-60 font-semibold py-3 transition-colors"
                >
                  {isSubmitting ? "Sending..." : "Send message"} <FiSend className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>
              <p className="mt-3 text-center text-xs text-slate-500">Or email <a href={mailtoLink()} className="font-medium text-orange-500 hover:underline">{EMAIL}</a></p>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
