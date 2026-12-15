"use client";

import { Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { useLanguage } from "@/context/language-context";
import { useToast } from "@/context/toast-context";

export function Footer() {
  const { content } = useLanguage();
  const { showToast } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.socials.email);
      showToast(content.hero.emailCopied);
    } catch {
      window.location.href = `mailto:${content.profile.socials.email}`;
    }
  };

  return (
    <footer id="contact" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-3xl border border-emerald-600/20 bg-gradient-to-br from-emerald-500/10 via-white to-white p-8 dark:border-emerald-400/20 dark:from-emerald-500/10 dark:via-[#0c1511] dark:to-[#0c1511] sm:p-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            {content.footer.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            {content.footer.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {content.footer.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${content.profile.socials.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-400 dark:text-emerald-950 dark:hover:bg-emerald-300"
            >
              <Mail className="h-4 w-4" />
              {content.footer.sendEmail}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-950/15 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-emerald-600/40 hover:bg-emerald-500/5 dark:border-emerald-500/20 dark:bg-[#070d0a] dark:text-zinc-100 dark:hover:border-emerald-400/40 dark:hover:bg-emerald-400/10"
            >
              <Copy className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              {content.profile.socials.email}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-emerald-950/10 pt-6 text-xs text-zinc-500 dark:border-emerald-500/15 dark:text-zinc-400 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              © 2026 {content.profile.name}. {content.footer.rights}
            </p>
            <p>{content.footer.builtWith}</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={content.profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-emerald-500/10 hover:text-emerald-800 dark:text-zinc-400 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={content.profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-emerald-500/10 hover:text-emerald-800 dark:text-zinc-400 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${content.profile.socials.email}`}
              aria-label="Email"
              className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-emerald-500/10 hover:text-emerald-800 dark:text-zinc-400 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
