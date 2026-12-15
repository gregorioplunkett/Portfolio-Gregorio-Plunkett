"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function Experience() {
  const { content } = useLanguage();

  if (content.experience.items.length === 0) return null;

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {content.experience.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            {content.experience.title}
          </h2>
        </div>

        <ol className="relative space-y-8 border-l border-zinc-200 pl-6 dark:border-zinc-800 sm:pl-8">
          {content.experience.items.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950 sm:-left-[41px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100" />
              </span>

              <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-zinc-700 sm:p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{item.company}</span>
                      <span>·</span>
                      <span>{item.location}</span>
                    </p>
                  </div>
                  <span className="inline-flex w-fit rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
}
