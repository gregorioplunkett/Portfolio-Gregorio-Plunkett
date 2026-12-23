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

const CATEGORY_THEMES: Record<
  string,
  {
    topBar: string;
    iconBox: string;
    dot: string;
    pillHover: string;
  }
> = {
  frontend: {
    topBar: "from-navy via-indigo to-mint dark:from-indigo dark:via-steel dark:to-mint",
    iconBox:
      "bg-primary text-primary-fg shadow-xs",
    dot: "bg-indigo dark:bg-mint",
    pillHover:
      "hover:border-indigo/50 hover:bg-mint/70 hover:text-navy dark:hover:border-mint/60 dark:hover:bg-indigo/75 dark:hover:text-mint",
  },
  backend: {
    topBar: "from-indigo via-steel to-sage dark:from-steel dark:via-sage dark:to-mint",
    iconBox:
      "bg-indigo text-[#F6FBF5] shadow-xs dark:bg-sage dark:text-navy",
    dot: "bg-steel dark:bg-sage",
    pillHover:
      "hover:border-indigo/50 hover:bg-indigo/15 hover:text-navy dark:hover:border-sage/60 dark:hover:bg-steel/30 dark:hover:text-mint",
  },
  data: {
    topBar: "from-steel via-sage to-mint dark:from-indigo dark:via-sage dark:to-mint",
    iconBox:
      "bg-steel text-[#F6FBF5] shadow-xs dark:bg-mint dark:text-navy",
    dot: "bg-steel dark:bg-mint",
    pillHover:
      "hover:border-steel hover:bg-steel/20 hover:text-navy dark:hover:border-mint/60 dark:hover:bg-sage/25 dark:hover:text-mint",
  },
  tools: {
    topBar: "from-sage via-indigo to-navy dark:from-mint dark:via-steel dark:to-indigo",
    iconBox:
      "bg-navy text-mint shadow-xs dark:bg-indigo dark:text-mint",
    dot: "bg-navy dark:bg-sage",
    pillHover:
      "hover:border-navy/45 hover:bg-sage/55 hover:text-navy dark:hover:border-mint/60 dark:hover:bg-indigo/70 dark:hover:text-mint",
  },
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
  hidden: { opacity: 0, y: 10, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 340,
      damping: 22,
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
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            {content.stack.title}
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {content.stack.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const theme =
              CATEGORY_THEMES[category.id] ?? CATEGORY_THEMES.frontend;

            return (
              <SpotlightCard
                key={category.id}
                className="group rounded-2xl border border-line-strong/60 bg-surface p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-md"
              >
                {/* Vivid top gradient accent bar */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.topBar}`}
                />

                {/* Oversized subtle watermark icon */}
                <Icon
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -right-5 h-28 w-28 text-steel/10 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 dark:text-mint/8"
                />

                <div className="relative z-20">
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${theme.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold tracking-tight text-fg">
                      {category.title}
                    </h3>
                  </div>

                  <motion.div
                    key={`${category.id}-${locale}`}
                    variants={badgeContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-wrap gap-2.5"
                  >
                    {category.items.map((tech, index) => (
                      <motion.span
                        key={`${category.id}-${index}`}
                        variants={badgeItemVariants}
                        whileHover={{ y: -3, scale: 1.04 }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 20,
                        }}
                        className={`inline-flex cursor-default items-center gap-2 rounded-xl border border-line bg-surface/90 px-3.5 py-2 text-xs font-medium text-fg shadow-2xs backdrop-blur-xs transition-colors ${theme.pillHover}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${theme.dot}`}
                        />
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
