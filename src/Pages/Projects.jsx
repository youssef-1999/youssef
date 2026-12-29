import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ImageOff, ChevronDown } from "lucide-react";
import { projects, projectCategories } from "../Components/Data";

const PAGE_SIZE = 6;

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    // Stagger only within a row so later cards never wait seconds to appear
    transition: { duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

function ProjectImage({ src, alt, eager }) {
  const [status, setStatus] = useState("loading");

  return (
    <div className="relative aspect-video overflow-hidden bg-neutral-800">
      {status === "loading" && (
        <div className="absolute inset-0 animate-pulse bg-linear-to-br from-neutral-800 via-neutral-700/60 to-neutral-800" />
      )}
      {status === "error" ? (
        <div className="absolute inset-0 grid place-items-center text-gray-500">
          <ImageOff size={32} />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const badge = project.badge || (project.category.includes("client") && "Client Project");

  return (
    <motion.article
      layout
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once: true, amount: 0.15 }}
      className="group flex flex-col bg-neutral-900/60 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10
                 hover:border-purple-500/40 hover:shadow-[0_20px_50px_-15px_rgba(139,92,246,0.35)]
                 transition-[border-color,box-shadow] duration-300"
    >
      <ProjectImage src={project.image} alt={project.title} eager={index < 3} />

      <div className="flex flex-col flex-1 p-6">
        {badge && (
          <span className="self-start mb-3 text-[11px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
            {badge}
          </span>
        )}
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3" title={project.desc}>
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-full
                         hover:bg-purple-200 transition-colors"
            >
              {project.demoLabel || "Live Demo"} <ExternalLink size={15} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 text-white text-sm font-semibold rounded-full
                         hover:bg-white/10 transition-colors"
            >
              <Github size={15} /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category.includes(filter))),
    [filter]
  );

  const counts = useMemo(
    () =>
      Object.fromEntries(
        projectCategories.map((c) => [
          c.id,
          c.id === "all" ? projects.length : projects.filter((p) => p.category.includes(c.id)).length,
        ])
      ),
    []
  );

  const selectFilter = (id) => {
    setFilter(id);
    setVisible(PAGE_SIZE);
  };

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  return (
    <section className="relative w-full py-24 px-6 md:px-12 overflow-hidden bg-ink">
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-gray-100 tracking-tight">
            Featured{" "}
            <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Production client platforms, full stack apps, and experiments — built with modern technologies
            and obsessive attention to detail.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist">
          {projectCategories.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => selectFilter(c.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  active ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-linear-to-r from-purple-600 to-pink-600"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">
                  {c.label} <span className="opacity-60">({counts[c.id]})</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {shown.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {remaining > 0 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white font-medium
                         hover:border-purple-400 hover:bg-white/5 transition-colors cursor-pointer"
            >
              Show more <span className="text-gray-400">({remaining})</span>
              <ChevronDown size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
