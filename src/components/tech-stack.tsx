"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layers, Wrench } from "lucide-react";
import { useLanguage } from "@/context/language-context";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  frontend: Layers,
  backend: Code2,
  data: Database,
  tools: Wrench,
};

export function TechStack() {
  const { content } = useLanguage();

  return (
    <section
      id="stack"
      className="scroll-mt-20 border-b border-emerald-950/10 py-16 dark:border-emerald-500/15 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            {content.stack.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            {content.stack.title}
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {content.stack.subtitle}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {content.stack.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-emerald-950/10 bg-white/80 p-5 transition-colors hover:border-emerald-600/35 dark:border-emerald-500/15 dark:bg-[#0c1511]/80 dark:hover:border-emerald-400/35"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600/25 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <span
                      key={tech.name}
                      className="rounded-lg border border-emerald-950/10 bg-[#fafcfb] px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-600/45 hover:bg-emerald-500/10 hover:text-emerald-900 dark:border-emerald-500/15 dark:bg-[#070d0a] dark:text-zinc-300 dark:hover:border-emerald-400/45 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-200"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
