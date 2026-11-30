"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, Layers, X } from "lucide-react";
import {
  projects,
  type Project,
  type ProjectCategory,
  type ProjectLink,
} from "@/data/portfolio";
import { GitHubIcon } from "./Icons";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

type FilterOption = "All" | ProjectCategory;

const filters: FilterOption[] = ["All", "Back-End", "Full-Stack"];

function getLinkIcon(label: ProjectLink["label"]) {
  if (label === "GitHub") {
    return <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  return <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />;
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-border">
      <MotionReveal>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Selected Works
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-text">
              Featured Projects
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="inline-flex rounded-md border border-border bg-surface p-1 self-start sm:self-auto"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "text-cta-text font-semibold"
                      : "text-text-muted hover:text-text"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded bg-cta-bg"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>
      </MotionReveal>

      <motion.div
        layout
        className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              <SpotlightCard className="h-full">
                <article className="group flex h-full flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Lihat arsitektur ${project.title}`}
                    className="relative block shrink-0 aspect-[16/10] w-full overflow-hidden border-b border-border bg-bg text-left cursor-pointer"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      loading={index < 2 ? "eager" : "lazy"}
                      sizes="(max-width: 768px) 100vw, 512px"
                      className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md border border-border bg-bg/90 px-2.5 py-1 font-mono text-[11px] text-text opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      Lihat Arsitektur
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-text-muted">
                      <span>{project.id}</span>
                      <span className="rounded border border-border bg-bg px-2 py-0.5">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-text leading-snug group-hover:text-white transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm text-text-muted leading-relaxed">
                      {project.description}
                    </p>

                    <ul
                      aria-label={`Tech stack ${project.title}`}
                      className="mt-5 flex flex-wrap gap-1.5"
                    >
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-text-muted group-hover:border-text/25 transition-colors"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all active:scale-[0.98] ${
                              link.label === "Live Demo"
                                ? "bg-cta-bg text-cta-text font-semibold hover:bg-cta-hover"
                                : "border border-border text-text hover:bg-bg hover:border-text/40"
                            }`}
                          >
                            {getLinkIcon(link.label)}
                            <span>{link.label}</span>
                          </a>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted hover:text-text transition-colors cursor-pointer"
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Arsitektur</span>
                      </button>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Architecture Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-lg rounded-lg border border-border bg-surface p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-text-muted">
                    {selectedProject.id} · {selectedProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-lg font-semibold text-text"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup detail arsitektur"
                  className="rounded-md border border-border p-1.5 text-text-muted hover:text-text hover:bg-bg transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm text-text-muted leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
                  Alur Arsitektur Sistem
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {selectedProject.architecture.map((node, i) => (
                    <div key={node} className="flex items-center gap-2">
                      <span className="rounded border border-border bg-bg px-3 py-1.5 font-mono text-xs text-text">
                        {node}
                      </span>
                      {i < selectedProject.architecture.length - 1 && (
                        <ArrowRight
                          className="h-3.5 w-3.5 text-text-muted shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {selectedProject.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-cta-bg px-3 py-1.5 text-xs font-semibold text-cta-text hover:bg-cta-hover transition-colors"
                    >
                      {getLinkIcon(link.label)}
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
