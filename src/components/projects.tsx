"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { useLanguage } from "@/context/language-context";
import type { ProjectCategory, ProjectItem } from "@/data";

type FilterValue = "all" | ProjectCategory;

export function Projects() {
  const { content } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const selectedProject: ProjectItem | null =
    content.projects.items.find((p) => p.id === selectedProjectId) ?? null;

  const filteredProjects =
    filter === "all"
      ? content.projects.items
      : content.projects.items.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filterButtons: { value: FilterValue; label: string }[] = [
    { value: "all", label: content.projects.filters.all },
    { value: "personal", label: content.projects.filters.personal },
    { value: "collaboration", label: content.projects.filters.collaboration },
  ];

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-emerald-950/10 py-16 dark:border-emerald-500/15 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              {content.projects.eyebrow}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              {content.projects.title}
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {content.projects.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex w-fit items-center rounded-xl border border-emerald-950/15 bg-emerald-950/5 p-1 text-xs font-medium dark:border-emerald-500/20 dark:bg-[#0c1511]"
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.value}
                type="button"
                onClick={() => setFilter(btn.value)}
                aria-pressed={filter === btn.value}
                className={`rounded-lg px-3 py-1.5 transition-colors ${
                  filter === btn.value
                    ? "bg-emerald-700 text-white shadow-xs dark:bg-emerald-400 dark:text-emerald-950"
                    : "text-zinc-600 hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-white transition-all hover:-translate-y-0.5 hover:border-emerald-600/40 hover:shadow-sm dark:border-emerald-500/15 dark:bg-[#0c1511]/80 dark:hover:border-emerald-400/40"
            >
              <div
                className={`relative h-40 w-full overflow-hidden border-b border-emerald-950/10 bg-gradient-to-br ${project.accent} dark:border-emerald-500/15`}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-emerald-950/15 bg-white/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-900 backdrop-blur dark:border-emerald-400/25 dark:bg-[#070d0a]/80 dark:text-emerald-300">
                        {content.projects.categoryLabels[project.category]}
                      </span>
                      <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                        {project.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-700/80 dark:text-zinc-300/80">
                      <FolderGit2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                      <span className="font-mono text-xs font-medium">
                        {project.role}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {project.title}
                  </h3>
                </div>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-emerald-950/10 bg-emerald-500/5 px-2 py-0.5 font-mono text-[11px] text-emerald-900 dark:border-emerald-500/20 dark:bg-emerald-400/10 dark:text-emerald-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="rounded-md border border-emerald-950/10 bg-emerald-500/5 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-emerald-500/20 dark:bg-emerald-400/10 dark:text-zinc-400">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-emerald-950/10 pt-4 dark:border-emerald-500/15">
                  <div className="flex items-center gap-3">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 transition-colors hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        {content.projects.sourceCode}
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 transition-colors hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {content.projects.liveDemo}
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 transition-colors hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    {content.projects.viewDetails}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </motion.div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProjectId(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-emerald-950/15 bg-white p-6 shadow-2xl dark:border-emerald-500/20 dark:bg-[#0c1511]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-300">
                    {content.projects.categoryLabels[selectedProject.category]}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {selectedProject.year}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-emerald-800 dark:text-emerald-400">
                  {content.projects.roleLabel}: {selectedProject.role}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label={content.projects.closeModal}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-950/15 text-zinc-600 transition-colors hover:bg-emerald-500/10 hover:text-emerald-900 dark:border-emerald-500/20 dark:text-zinc-400 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {selectedProject.fullDescription}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {content.projects.highlightsLabel}
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-emerald-950/10 bg-emerald-500/5 px-2.5 py-1 font-mono text-xs text-emerald-900 dark:border-emerald-500/20 dark:bg-emerald-400/10 dark:text-emerald-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-emerald-950/10 pt-5 dark:border-emerald-500/15">
              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-400 dark:text-emerald-950 dark:hover:bg-emerald-300"
                >
                  <ExternalLink className="h-4 w-4" />
                  {content.projects.liveDemo}
                </a>
              )}
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-950/15 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-zinc-100 dark:hover:bg-emerald-400/10"
                >
                  <GitHubIcon className="h-4 w-4" />
                  {content.projects.sourceCode}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
