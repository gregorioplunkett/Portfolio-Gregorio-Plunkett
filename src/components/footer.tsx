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
        <div className="rounded-3xl border border-line bg-gradient-to-br from-mint/45 via-surface to-surface p-8 dark:from-indigo/35 dark:via-surface dark:to-surface sm:p-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            {content.footer.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            {content.footer.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-fg-body sm:text-base">
            {content.footer.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${content.profile.socials.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-fg transition-colors hover:bg-primary-hover"
            >
              <Mail className="h-4 w-4" />
              {content.footer.sendEmail}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-line-strong hover:bg-accent-soft"
            >
              <Copy className="h-4 w-4 text-accent" />
              {content.profile.socials.email}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-fg-muted sm:flex-row sm:items-center">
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
              className="rounded-lg p-2 text-fg-muted transition-colors hover:bg-accent-soft hover:text-fg"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={content.profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg p-2 text-fg-muted transition-colors hover:bg-accent-soft hover:text-fg"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${content.profile.socials.email}`}
              aria-label="Email"
              className="rounded-lg p-2 text-fg-muted transition-colors hover:bg-accent-soft hover:text-fg"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
