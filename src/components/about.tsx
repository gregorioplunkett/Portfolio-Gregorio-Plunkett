"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useLanguage } from "@/context/language-context";

function renderFormattedParagraph(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-fg">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export function About() {
  const { content } = useLanguage();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-line py-16 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            {content.about.eyebrow}
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 text-justify text-base leading-relaxed text-fg-body lg:col-span-7">
            {content.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{renderFormattedParagraph(paragraph)}</p>
            ))}

            <div className="pt-3">
              <a
                href={content.profile.cvUrl}
                download={content.profile.cvFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-accent-soft px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:bg-sage/60 dark:hover:bg-indigo/70"
              >
                <Download className="h-4 w-4" />
                {content.about.downloadCv}
              </a>
            </div>
          </div>

          {/* Editorial typographic spec list — no cards */}
          <dl className="flex flex-col justify-center divide-y divide-line border-l-2 border-accent/60 pl-6 lg:col-span-5">
            {content.about.highlights.map((item) => (
              <div key={item.label} className="py-5 first:pt-1 last:pb-1">
                <dt className="font-mono text-xs font-medium tracking-wider text-accent">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-xl font-medium leading-snug tracking-tight text-fg sm:text-2xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </section>
  );
}
