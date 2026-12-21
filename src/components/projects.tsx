"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FileDown,
  FolderGit2,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { SpotlightCard } from "@/components/spotlight-card";
import { ProjectModalFlair } from "@/components/project-modal-flair";
import { useLanguage } from "@/context/language-context";
import type { ProjectItem } from "@/data";

export function Projects() {
  const { content } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const selectedProject: ProjectItem | null =
    content.projects.items.find((p) => p.id === selectedProjectId) ?? null;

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

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-line py-16 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="mb-10 max-w-xl space-y-2">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            {content.projects.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            {content.projects.title}
          </h2>
          <p className="text-sm leading-relaxed text-fg-body sm:text-base">
            {content.projects.subtitle}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.projects.items.map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex"
            >
                <SpotlightCard className="group flex w-full flex-col rounded-2xl border border-line bg-surface transition-all hover:-translate-y-0.5 hover:border-line-strong hover:shadow-sm">
                  <div
                    className={`relative h-44 w-full overflow-hidden border-b border-line bg-gradient-to-br ${project.accent}`}
                  >
                    {project.image ? (
                      <>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute right-3 top-3 rounded-full border border-line bg-surface/85 px-2.5 py-0.5 font-mono text-[11px] text-fg backdrop-blur-sm">
                          {project.year}
                        </span>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between p-4">
                        <div className="flex items-center justify-end">
                          <span className="font-mono text-xs text-fg-muted">
                            {project.year}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-fg-body">
                          <FolderGit2 className="h-5 w-5 text-accent" />
                          <span className="font-mono text-xs font-medium">
                            {project.role}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="relative z-20 flex flex-1 flex-col p-5">
                    <div className="space-y-0.5">
                      <h3 className="text-lg font-semibold tracking-tight text-fg">
                        {project.title}
                      </h3>
                      {project.image && (
                        <p className="font-mono text-xs text-accent">
                          {project.role}
                        </p>
                      )}
                    </div>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-body">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-surface-alt px-2 py-0.5 font-mono text-[11px] text-fg-body"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 4 && (
                        <span className="rounded-md border border-line bg-surface-alt px-2 py-0.5 font-mono text-[11px] text-fg-muted">
                          +{project.stack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                      <div className="flex items-center gap-3">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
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
                            className="inline-flex items-center gap-1 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {content.projects.liveDemo}
                          </a>
                        )}
                        {project.documentUrl && (
                          <a
                            href={project.documentUrl}
                            download={project.documentFileName ?? true}
                            className="inline-flex items-center gap-1 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
                          >
                            <FileDown className="h-3.5 w-3.5" />
                            {project.documentLabel ??
                              content.projects.downloadReport}
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-fg"
                      >
                        {content.projects.viewDetails}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 p-4 backdrop-blur-xs"
            onClick={() => setSelectedProjectId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-line-strong bg-surface p-6 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="order-1 flex justify-center pt-1 sm:order-2 sm:shrink-0 sm:pt-0">
                  <ProjectModalFlair projectId={selectedProject.id} />
                </div>

                <div className="order-2 min-w-0 sm:order-1 sm:flex-1">
                  <span className="font-mono text-xs text-fg-muted">
                    {selectedProject.year}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 text-2xl font-bold tracking-tight text-fg"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-accent">
                    {content.projects.roleLabel}: {selectedProject.role}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label={content.projects.closeModal}
                  className="absolute right-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg border border-line text-fg-muted transition-colors hover:bg-accent-soft hover:text-fg sm:static sm:order-3 sm:shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedProject.image && (
                <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-xl border border-line bg-surface-alt">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 576px"
                    className="object-cover"
                  />
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-fg-body">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  {content.projects.highlightsLabel}
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-fg-body">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-surface-alt px-2.5 py-1 font-mono text-xs text-fg-body"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-fg transition-colors hover:bg-primary-hover"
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
                    className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-line-strong hover:bg-accent-soft"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    {content.projects.sourceCode}
                  </a>
                )}
                {selectedProject.documentUrl && (
                  <a
                    href={selectedProject.documentUrl}
                    download={selectedProject.documentFileName ?? true}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-fg transition-colors hover:bg-primary-hover"
                  >
                    <FileDown className="h-4 w-4" />
                    {selectedProject.documentLabel ??
                      content.projects.downloadReport}
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
