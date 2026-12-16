"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layers, Wrench } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { SpotlightCard } from "@/components/spotlight-card";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  frontend: Layers,
  backend: Code2,
  data: Database,
  tools: Wrench,
};

const badgeContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const badgeItemVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 320,
      damping: 24,
    },
  },
};

export function TechStack() {
  const { content, locale } = useLanguage();

  return (
    <section
      id="stack"
      className="scroll-mt-20 border-b border-line py-16 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            {content.stack.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            {content.stack.title}
          </h2>
          <p className="text-sm leading-relaxed text-fg-body sm:text-base">
            {content.stack.subtitle}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {content.stack.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <SpotlightCard
                key={category.id}
                className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
              >
                <div className="relative z-20">
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-accent-soft text-fg">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-semibold text-fg">
                      {category.title}
                    </h3>
                  </div>

                  <motion.div
                    key={`${category.id}-${locale}`}
                    variants={badgeContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-wrap gap-2"
                  >
                    {category.items.map((tech, index) => (
                      <motion.span
                        key={`${category.id}-${index}`}
                        variants={badgeItemVariants}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 22,
                        }}
                        className="cursor-default rounded-lg border border-line bg-surface-alt px-3 py-1.5 text-xs font-medium text-fg-body transition-colors hover:border-line-strong hover:bg-mint/60 hover:text-navy dark:hover:bg-indigo/70 dark:hover:text-mint"
                      >
                        {tech.name}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
