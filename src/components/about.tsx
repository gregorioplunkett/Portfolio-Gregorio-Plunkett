"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function About() {
  const { content } = useLanguage();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-emerald-950/10 py-16 dark:border-emerald-500/15 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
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
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-900 transition-colors hover:border-emerald-600/50 hover:bg-emerald-500/15 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-400/15"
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
                className="rounded-2xl border border-emerald-950/10 bg-white/80 p-4 dark:border-emerald-500/15 dark:bg-[#0c1511]/80"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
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
