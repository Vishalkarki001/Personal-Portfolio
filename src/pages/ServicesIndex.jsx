import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import Header from "../component/Header";
import Footer from "../component/Footer";
import Gototop from "../component/Gototop";
import Seo from "../component/Seo";
import Cta from "../component/Cta";
import { FadeUp, Stagger, Item, SpotlightGrid } from "../component/motion";
import { SERVICE_CATEGORIES, servicePath, services } from "../data/services";
import { absoluteUrl } from "../data/site";

export const SERVICES_INDEX_META = {
  title: "Web Development Services: React, Next.js, Node.js & AI | Vishal Karki",
  description:
    "Freelance web development services for clients worldwide: React and Next.js apps, Node.js APIs, AI-powered tools, business websites, PWAs, dashboards and ongoing support.",
};

export default function ServicesIndex() {
  return (
    <div className="min-h-screen bg-white dark:bg-transparent text-slate-900 dark:text-white selection:bg-orange-500/30">
      <Seo title={SERVICES_INDEX_META.title} description={SERVICES_INDEX_META.description} canonical={absoluteUrl("/services")} />
      <Header />
      <main>
        <section className="relative overflow-hidden pt-32 pb-16">
          <div className="relative max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-orange-500">Services</p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              What I can build for you
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Full-stack web development for startups, agencies and businesses worldwide. Pick the service closest to your need, or just message me and I&apos;ll point you to the right one.
            </p>
            <div className="mt-8"><Cta topic="a project" align="center" size="lg" /></div>
          </div>
        </section>

        {SERVICE_CATEGORIES.map((cat) => (
          <section key={cat} className="py-14 odd:section-alt">
            <div className="max-w-7xl mx-auto px-6">
              <FadeUp as="h2" className="text-2xl font-bold text-slate-900 dark:text-white">{cat}</FadeUp>
              <SpotlightGrid>
              <Stagger className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
                {services.filter((s) => s.category === cat).map((s) => (
                  <Item key={s.slug} className="h-full">
                  <Link to={servicePath(s.slug)} className="group spotlight-card h-full card-surface rounded-3xl p-6 flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">{s.short}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 flex-1">{s.metaDescription}</p>
                    <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                      <span className="text-slate-500 dark:text-slate-400">{s.timeline}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-orange-500 shrink-0">Details <FiArrowRight className="group-hover:translate-x-1 transition-transform" /></span>
                    </div>
                  </Link>
                  </Item>
                ))}
              </Stagger>
              </SpotlightGrid>
            </div>
          </section>
        ))}
      </main>
      <Footer />
      <Gototop />
    </div>
  );
}
