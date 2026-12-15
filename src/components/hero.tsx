"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Clock,
  Copy,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { useLanguage } from "@/context/language-context";
import { useToast } from "@/context/toast-context";

export function Hero() {
  const { content, locale } = useLanguage();
  const { showToast } = useToast();
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const formatTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat(
          locale === "es" ? "es-AR" : "en-US",
          {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: content.profile.timezone,
          }
        ).format(now);
        setLocalTime(formatted);
      } catch {
        setLocalTime("");
      }
    };

    formatTime();
    const interval = setInterval(formatTime, 30_000);
    return () => clearInterval(interval);
  }, [content.profile.timezone, locale]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.socials.email);
      showToast(content.hero.emailCopied);
    } catch {
      window.location.href = `mailto:${content.profile.socials.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-gradient-to-b from-zinc-200/60 via-zinc-100/20 to-transparent blur-3xl dark:from-zinc-800/40 dark:via-zinc-900/10"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        <div className="flex flex-col-reverse items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-6">
            {content.profile.available && (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{content.profile.availability}</span>
              </div>
            )}

            <div className="space-y-3">
              <h1 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
                {content.profile.name}
              </h1>
              <p className="font-mono text-base font-medium text-zinc-600 dark:text-zinc-400 sm:text-lg">
                {content.profile.role}
              </p>
              <p className="max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                {content.profile.headline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {content.profile.location}
              </span>
              {localTime && (
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Clock className="h-3.5 w-3.5" />
                  {content.hero.localTime}: {localTime}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={content.profile.cvUrl}
                download={content.profile.cvFileName}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Download className="h-4 w-4" />
                {content.hero.downloadCv}
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                {content.hero.viewProjects}
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-transparent px-3.5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                <Copy className="h-4 w-4" />
                {content.hero.copyEmail}
              </button>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={content.profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-50"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={content.profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-50"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={`mailto:${content.profile.socials.email}`}
                aria-label="Email"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-50"
              >
                <Mail className="h-3.5 w-3.5" />
                {content.profile.socials.email}
              </a>
            </div>
          </div>

          <div className="relative shrink-0">
            <div className="relative aspect-[4/5] w-40 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:w-48 md:w-56">
              <Image
                src={content.profile.avatar}
                alt={content.profile.name}
                fill
                priority
                sizes="(max-width: 768px) 192px, 224px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
