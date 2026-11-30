import { FiGithub, FiArrowUpRight, FiExternalLink } from "react-icons/fi";

export default function ProjectCard({ project, compact = false }) {
  return (
    <article className="group card-surface rounded-3xl overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="w-full h-52 object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <a
          href={project.live || project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="absolute top-4 right-4 grid place-items-center w-10 h-10 rounded-full bg-white/90 dark:bg-black/70 text-slate-800 dark:text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all hover:text-orange-500"
        >
          <FiArrowUpRight />
        </a>
        {project.featured && !compact && (
          <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900 text-white">
            Featured
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        {project.tagline && (
          <p className="text-xs font-semibold text-orange-500">{project.tagline}</p>
        )}
        <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
        <p className={`mt-2 text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-1 ${compact ? "line-clamp-4" : ""}`}>
          {project.description}
        </p>

        {!compact && project.highlights && (
          <ul className="mt-4 space-y-1.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-white hover:text-orange-500 transition-colors"
            >
              <FiGithub /> Code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
            >
              <FiExternalLink /> Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
