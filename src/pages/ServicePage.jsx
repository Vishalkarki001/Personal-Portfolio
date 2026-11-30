import { Link, useParams, Navigate } from "react-router-dom";
import { FiCheck, FiChevronDown, FiArrowRight, FiMapPin, FiClock } from "react-icons/fi";
import Header from "../component/Header";
import Footer from "../component/Footer";
import Gototop from "../component/Gototop";
import Seo from "../component/Seo";
import Icon from "../component/icons";
import Cta from "../component/Cta";
import ProjectCard from "../component/ProjectCard";
import { FadeUp, Stagger, Item, TextReveal, SpotlightGrid } from "../component/motion";
import { DEFAULT_PROCESS, serviceBySlug, servicePath, services } from "../data/services";
import { projectBySlug } from "../data/projects";
import { AVAILABILITY_NOTE, LOCATION, SITE_NAME, TIMEZONE, absoluteUrl } from "../data/site";

function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <FadeUp className={`${center ? "text-center mx-auto" : ""} max-w-2xl mb-12`}>
      <p className="text-sm font-semibold text-orange-500">{eyebrow}</p>
      <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">{title}</h2>
      {text && <p className="mt-4 text-slate-600 dark:text-slate-400">{text}</p>}
    </FadeUp>
  );
}

export default function ServicePage({ slug: slugProp }) {
  const params = useParams();
  const slug = slugProp || params.slug;
  const s = serviceBySlug(slug);
  if (!s) return <Navigate to="/services" replace />;

  const related = s.related.map(serviceBySlug).filter(Boolean);
  const work = s.projects.map(projectBySlug).filter(Boolean);
  const process = s.process || DEFAULT_PROCESS;
  const canonical = absoluteUrl(servicePath(s.slug));

  return (
    <div className="min-h-screen bg-white dark:bg-transparent text-slate-900 dark:text-white selection:bg-orange-500/30">
      <Seo title={s.metaTitle} description={s.metaDescription} canonical={canonical} />
      <Header />

      <main>
        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-32 pb-20">

          <div className="relative max-w-7xl mx-auto px-6">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link to="/" className="hover:text-orange-500">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to="/services" className="hover:text-orange-500">Services</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-slate-900 dark:text-white font-medium">{s.short}</li>
              </ol>
            </nav>

            <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  {s.eyebrow}
                </span>
                <TextReveal
                  as="h1"
                  text={s.h1}
                  delay={0.1}
                  stagger={0.045}
                  className="mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1] font-bold tracking-tight text-slate-900 dark:text-white"
                />
                <p className="anim-up mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl" style={{ "--d": "0.45s" }}>{s.intro}</p>

                <div className="anim-up mt-8" style={{ "--d": "0.55s" }}>
                  <Cta topic={s.short} size="lg" />
                </div>

                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {s.highlights.map((h) => (
                    <li key={h} className="inline-flex items-center gap-2">
                      <FiCheck className="text-green-500" /> {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick facts card */}
              <aside className="anim-up card-surface rounded-3xl p-7 lg:mt-10" style={{ "--d": "0.3s" }}>
                <p className="text-xs font-semibold text-orange-500">At a glance</p>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-slate-100 dark:border-white/5 pb-3">
                    <dt className="text-slate-500 dark:text-slate-400">Quote</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white text-right">Free, within 48 hours</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-100 dark:border-white/5 pb-3">
                    <dt className="text-slate-500 dark:text-slate-400">Timeline</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white text-right">{s.timeline}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-100 dark:border-white/5 pb-3">
                    <dt className="text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5"><FiMapPin /> Based in</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white text-right">{LOCATION}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5"><FiClock /> Hours</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white text-right">{TIMEZONE}<br /><span className="font-normal text-slate-600 dark:text-slate-400">{AVAILABILITY_NOTE}</span></dd>
                  </div>
                </dl>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.stack.slice(0, 6).map((t) => (
                    <span key={t} className="text-xs font-medium px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">{t}</span>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ── What you get ────────────────────────────────── */}
        <section className="py-20 section-alt">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading eyebrow="What you get" title={<>Everything included in {s.short}</>} />
            <SpotlightGrid>
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
              {s.features.map((f) => (
                <Item key={f.title} className="spotlight-card card-surface rounded-3xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all">
                  <div className="grid place-items-center w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 text-xl">
                    <Icon name={f.icon} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.text}</p>
                </Item>
              ))}
            </Stagger>
            </SpotlightGrid>
          </div>
        </section>

        {/* ── Who it's for + deliverables ─────────────────── */}
        <section className="py-20 section-alt">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
            <FadeUp>
              <p className="text-sm font-semibold text-orange-500">Who this is for</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">A good fit if you are…</h2>
              <ul className="mt-6 space-y-4">
                {s.audience.map((a) => (
                  <li key={a} className="flex gap-3 text-slate-700 dark:text-slate-300">
                    <span className="mt-1 grid place-items-center w-6 h-6 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 shrink-0"><FiCheck /></span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
            <FadeUp delay={0.1} className="card-surface rounded-3xl p-8">
              <p className="text-sm font-semibold text-orange-500">Deliverables</p>
              <h3 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">What lands in your inbox</h3>
              <ul className="mt-6 space-y-3">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-slate-700 dark:text-slate-300">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10">
                <p className="text-xs font-semibold text-slate-500">Tech stack</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.stack.map((t) => (
                    <span key={t} className="text-xs font-medium px-3 py-1 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300">{t}</span>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ── Process ─────────────────────────────────────── */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading eyebrow="How it works" title={<>Simple, predictable process</>} text="You always know what's happening, what it costs and what comes next." />
            <Stagger as="ol" className="grid gap-6 md:grid-cols-5" stagger={0.1}>
              {process.map((p, i) => (
                <Item as="li" key={p.title} className="relative card-surface rounded-3xl p-6">
                  <span className="text-4xl font-bold text-orange-500/20">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-bold text-slate-900 dark:text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.text}</p>
                </Item>
              ))}
            </Stagger>
          </div>
        </section>

        {/* ── Related work ────────────────────────────────── */}
        {work.length > 0 && (
          <section className="py-20 section-alt">
            <div className="max-w-7xl mx-auto px-6">
              <SectionHeading eyebrow="Proof" title={<>Related work</>} text="Real projects with code and live links, not stock mock-ups." />
              <Stagger className={`grid gap-8 ${work.length === 1 ? "max-w-xl mx-auto" : work.length === 2 ? "md:grid-cols-2 max-w-5xl mx-auto" : "md:grid-cols-2 lg:grid-cols-3"}`}>
                {work.map((p) => (
                  <Item key={p.slug} className="h-full"><ProjectCard project={p} compact /></Item>
                ))}
              </Stagger>
              <div className="mt-10 text-center">
                <Link to="/#projects" className="inline-flex items-center gap-2 font-semibold text-orange-500 hover:text-orange-600">
                  See all projects <FiArrowRight />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* ── FAQ ─────────────────────────────────────────── */}
        <section className="py-20 section-alt">
          <div className="max-w-3xl mx-auto px-6">
            <SectionHeading eyebrow="FAQ" title={<>Common questions</>} />
            <Stagger className="space-y-3" stagger={0.06}>
              {s.faqs.map((f) => (
                <Item as="details" key={f.q} className="group card-surface rounded-3xl transition-colors">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 font-semibold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <FiChevronDown className="shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 -mt-1 text-slate-600 dark:text-slate-400 leading-relaxed">{f.a}</p>
                </Item>
              ))}
            </Stagger>
          </div>
        </section>

        {/* ── Final CTA ───────────────────────────────────── */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <FadeUp className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 p-10 sm:p-14 text-white text-center">
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Ready to talk about {s.short.toLowerCase()}?</h2>
                <p className="mt-4 text-white/90 max-w-xl mx-auto">Send a message with a line or two about your project. You&apos;ll hear back from {SITE_NAME} within one business day with next steps and a free quote.</p>
                <div className="mt-8"><Cta topic={s.short} align="center" size="lg" light /></div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ── Related services ────────────────────────────── */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Related services</h2>
            <Stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
              {related.map((r) => (
                <Item key={r.slug} className="h-full">
                <Link to={servicePath(r.slug)} className="group block h-full card-surface rounded-3xl p-5 hover:-translate-y-1 hover:shadow-lg transition-all">
                  <p className="text-xs font-semibold text-orange-500">{r.category}</p>
                  <p className="mt-1 font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">{r.short}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{r.metaDescription}</p>
                </Link>
                </Item>
              ))}
            </Stagger>
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-300">All services:</span>
              {services.filter((x) => x.slug !== s.slug).map((x) => (
                <Link key={x.slug} to={servicePath(x.slug)} className="hover:text-orange-500">{x.short}</Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Gototop />
    </div>
  );
}
