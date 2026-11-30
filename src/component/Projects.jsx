import { FiGithub, FiExternalLink, FiArrowRight } from "react-icons/fi";
import { FadeUp, Stagger, Item, Tilt, m, Parallax } from "./motion";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

const FEATURED_COUNT = 3;

function FeaturedProject({ project, flip = false }) {
  return (
    <FadeUp as="article" className="group grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center">
      {/* Image */}
      <Tilt max={4} scale={1.01} className={`relative ${flip ? "lg:order-2" : ""}`}>
        <a href={project.live || project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} className="relative block rounded-3xl overflow-hidden card-surface shadow-xl">
          <Parallax range={18} className="w-full aspect-[16/10] overflow-hidden">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              decoding="async"
              className="w-full h-[112%] -mt-[6%] object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </Parallax>
          <span className="absolute top-4 left-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-black/60 text-white backdrop-blur">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Live product
          </span>
        </a>
      </Tilt>

      {/* Copy */}
      <div className={flip ? "lg:order-1" : ""}>
        <p className="text-xs font-semibold text-orange-500">{project.tagline}</p>
        <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
        <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">{project.description}</p>

        {project.highlights && (
          <ul className="mt-5 space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="text-xs font-medium px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">{t}</span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          {project.live && (
            <m.a
              whileHover={{ y: -2 }}
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-700 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 text-sm font-semibold transition-colors"
            >
              <FiExternalLink /> Open live app <FiArrowRight className="transition-transform group-hover/btn:translate-x-1" />
            </m.a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-white hover:text-orange-500 transition-colors"
            >
              <FiGithub /> Source code
            </a>
          )}
        </div>
      </div>
    </FadeUp>
  );
}

const Projects = () => {
  const featured = projects.slice(0, FEATURED_COUNT);
  const rest = projects.slice(FEATURED_COUNT);

  return (
    <section id="projects" className="relative py-24 overflow-hidden section-alt">
      <div className="relative max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <p className="text-sm font-semibold text-orange-500">Recent work</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Production apps, client websites and side projects. Code and live links included.
          </p>
        </FadeUp>

        <div className="space-y-20">
          {featured.map((p, i) => (
            <FeaturedProject key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>

        <FadeUp className="mt-24 mb-8 flex items-center gap-4">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">More projects</h3>
          <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
        </FadeUp>

        <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {rest.map((project) => (
            <Item key={project.slug} className="h-full">
              <ProjectCard project={project} compact />
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default Projects;
