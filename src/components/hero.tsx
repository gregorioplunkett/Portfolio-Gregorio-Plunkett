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
  const fullName = content.profile.name;
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const id = setTimeout(() => setTypedCount(fullName.length), 0);
      return () => clearTimeout(id);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= fullName.length) {
        clearInterval(interval);
      }
    }, 38);

    return () => clearInterval(interval);
  }, [fullName]);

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
      className="relative overflow-hidden border-b border-line pt-14 sm:pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-80 max-w-3xl rounded-full bg-gradient-to-b from-mint/60 via-steel/20 to-transparent blur-3xl dark:from-indigo/40 dark:via-steel/15"
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end md:gap-6">
          <div className="min-w-0 flex-1 space-y-6 pb-4 md:pb-20">
            {content.profile.available && (
              <div className="inline-flex items-center gap-2 rounded-full border border-sage bg-mint/55 px-3 py-1 text-xs font-medium text-navy dark:border-sage/35 dark:bg-sage/15 dark:text-mint">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo opacity-75 dark:bg-mint" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo dark:bg-mint" />
                </span>
                <span>{content.profile.availability}</span>
              </div>
            )}

            <div className="space-y-3">
              <h1
                aria-label={fullName}
                className="relative text-4xl font-bold leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-[3.6rem] md:whitespace-nowrap"
              >
                {/* Invisible spacer to prevent layout shift while typing */}
                <span aria-hidden="true" className="invisible select-none">
                  {fullName}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 inline-flex flex-wrap items-baseline md:flex-nowrap"
                >
                  <span>{fullName.slice(0, typedCount)}</span>
                  <motion.span
                    animate={
                      typedCount < fullName.length
                        ? { opacity: [1, 1, 0, 0] }
                        : { opacity: 0 }
                    }
                    transition={
                      typedCount < fullName.length
                        ? {
                            repeat: Infinity,
                            duration: 0.7,
                            times: [0, 0.5, 0.51, 1],
                            ease: "linear",
                          }
                        : { duration: 0.25, ease: "easeOut" }
                    }
                    className="ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] rounded-full bg-accent"
                  />
                </span>
              </h1>
              <p className="font-mono text-base font-medium text-accent sm:text-lg">
                {content.profile.role}
              </p>
              <p className="max-w-xl text-base leading-relaxed text-fg-body sm:text-lg">
                {content.profile.headline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-steel" />
                {content.profile.location}
              </span>
              {localTime && (
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Clock className="h-3.5 w-3.5 text-steel" />
                  {content.hero.localTime}: {localTime}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={content.profile.cvUrl}
                download={content.profile.cvFileName}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-fg shadow-xs transition-colors hover:bg-primary-hover"
              >
                <Download className="h-4 w-4" />
                {content.hero.downloadCv}
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-line-strong hover:bg-accent-soft"
              >
                {content.hero.viewProjects}
                <ArrowDownRight className="h-4 w-4 text-accent" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-transparent px-3.5 py-2.5 text-sm font-medium text-fg-body transition-colors hover:border-line-strong hover:bg-accent-soft hover:text-fg"
              >
                <Copy className="h-4 w-4" />
                {content.hero.copyEmail}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={content.profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/80 px-3 py-1.5 text-xs font-medium text-fg-body transition-colors hover:border-line-strong hover:bg-accent-soft hover:text-fg"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={content.profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/80 px-3 py-1.5 text-xs font-medium text-fg-body transition-colors hover:border-line-strong hover:bg-accent-soft hover:text-fg"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={`mailto:${content.profile.socials.email}`}
                aria-label="Email"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/80 px-3 py-1.5 text-xs font-medium text-fg-body transition-colors hover:border-line-strong hover:bg-accent-soft hover:text-fg"
              >
                <Mail className="h-3.5 w-3.5" />
                {content.profile.socials.email}
              </a>
            </div>
          </div>

          <div className="relative shrink-0 self-center md:self-end">
            {/* Soft ambient glow behind the silhouette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-0 top-8 -z-10 rounded-full bg-gradient-to-t from-mint/60 via-steel/25 to-transparent blur-3xl dark:from-indigo/60 dark:via-steel/20"
            />
            <div className="relative aspect-[712/1000] w-64 sm:w-72 md:w-72 lg:w-[325px]">
              <Image
                src={content.profile.avatar}
                alt={content.profile.name}
                fill
                priority
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 325px"
                className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(2,8,135,0.18)] dark:drop-shadow-[0_14px_28px_rgba(198,235,190,0.14)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
