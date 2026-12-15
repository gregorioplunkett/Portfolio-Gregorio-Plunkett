"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function About() {
  const { content } = useLanguage();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {content.about.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            {content.about.title}
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 lg:col-span-2">
            {content.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="pt-2">
              <a
                href={content.profile.cvUrl}
                download={content.profile.cvFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <Download className="h-4 w-4" />
                {content.about.downloadCv}
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {content.about.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/50"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
