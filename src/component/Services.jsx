import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { FadeUp, Stagger, Item, SpotlightGrid } from "./motion";
import Icon from "./icons";
import { servicePath, services } from "../data/services";

// Six services highlighted on the home page; every page is linked from /services.
const FEATURED = [
  { slug: "full-stack-developer", icon: "code" },
  { slug: "ai-web-app-development", icon: "cpu" },
  { slug: "business-website-development", icon: "globe" },
  { slug: "saas-mvp-development", icon: "zap" },
  { slug: "pwa-development", icon: "smartphone" },
  { slug: "hire-remote-developer-india", icon: "users" },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 section-alt">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <p className="text-sm font-semibold text-orange-500">What I offer</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Services for clients worldwide
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Free quote within 48 hours, weekly demos and code you own. Remote from India with US, UK and EU overlap.
          </p>
        </FadeUp>

        <SpotlightGrid>
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {FEATURED.map((f) => {
            const s = services.find((x) => x.slug === f.slug);
            if (!s) return null;
            return (
              <Item key={s.slug} className="h-full">
                <Link
                  to={servicePath(s.slug)}
                  className="group spotlight-card card-surface rounded-3xl p-6 h-full flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="grid place-items-center w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 text-xl">
                    <Icon name={f.icon} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">{s.short}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 flex-1">{s.metaDescription}</p>
                  <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange-500">
                    Learn more <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </p>
                </Link>
              </Item>
            );
          })}
        </Stagger>
        </SpotlightGrid>

        <FadeUp className="mt-10 text-center">
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-white/15 font-semibold text-slate-800 dark:text-white hover:border-orange-400 hover:text-orange-500 transition-all hover:-translate-y-0.5"
          >
            View all {services.length} services <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
