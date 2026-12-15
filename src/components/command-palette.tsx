"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import {
  Briefcase,
  Code2,
  Copy,
  Download,
  FolderGit2,
  Languages,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useToast } from "@/context/toast-context";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  group: "navigation" | "actions";
  label: string;
  icon: typeof Search;
  action: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  if (!open) return null;
  return <CommandPaletteDialog onClose={onClose} />;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const { content, toggleLocale } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const { showToast } = useToast();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, []);

  const commands = useMemo<CommandItem[]>(() => {
    const navigateTo = (selector: string) => {
      onClose();
      const target = document.querySelector(selector);
      target?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "nav-about",
        group: "navigation",
        label: content.nav.about,
        icon: User,
        action: () => navigateTo("#about"),
      },
      ...(content.experience.items.length > 0
        ? [
            {
              id: "nav-experience",
              group: "navigation" as const,
              label: content.nav.experience,
              icon: Briefcase,
              action: () => navigateTo("#experience"),
            },
          ]
        : []),
      {
        id: "nav-stack",
        group: "navigation",
        label: content.nav.stack,
        icon: Code2,
        action: () => navigateTo("#stack"),
      },
      {
        id: "nav-projects",
        group: "navigation",
        label: content.nav.projects,
        icon: FolderGit2,
        action: () => navigateTo("#projects"),
      },
      {
        id: "nav-contact",
        group: "navigation",
        label: content.nav.contact,
        icon: Mail,
        action: () => navigateTo("#contact"),
      },
      {
        id: "act-theme",
        group: "actions",
        label: content.commandPalette.actions.toggleTheme,
        icon: resolvedTheme === "dark" ? Sun : Moon,
        action: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          onClose();
        },
      },
      {
        id: "act-language",
        group: "actions",
        label: content.commandPalette.actions.toggleLanguage,
        icon: Languages,
        action: () => {
          toggleLocale();
          onClose();
        },
      },
      {
        id: "act-copy-email",
        group: "actions",
        label: content.commandPalette.actions.copyEmail,
        icon: Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(content.profile.socials.email);
            showToast(content.hero.emailCopied);
          } catch {
            window.location.href = `mailto:${content.profile.socials.email}`;
          }
          onClose();
        },
      },
      {
        id: "act-download-cv",
        group: "actions",
        label: content.commandPalette.actions.downloadCv,
        icon: Download,
        action: () => {
          const link = document.createElement("a");
          link.href = content.profile.cvUrl;
          link.download = content.profile.cvFileName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
    ];
  }, [content, onClose, resolvedTheme, setTheme, showToast, toggleLocale]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;
    return commands.filter((cmd) =>
      cmd.label.toLowerCase().includes(normalized)
    );
  }, [commands, query]);

  const navGroup = filtered.filter((c) => c.group === "navigation");
  const actionGroup = filtered.filter((c) => c.group === "actions");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/50 px-4 pt-[15vh] backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-emerald-950/15 bg-white shadow-2xl dark:border-emerald-500/20 dark:bg-[#0c1511]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-emerald-950/10 px-4 py-3 dark:border-emerald-500/15">
          <Search className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={content.commandPalette.placeholder}
            className="w-full bg-transparent text-sm text-zinc-950 outline-none placeholder:text-zinc-400 dark:text-zinc-50"
          />
          <kbd className="rounded border border-emerald-950/15 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 dark:border-emerald-500/20">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
              {content.commandPalette.noResults}
            </p>
          ) : (
            <div className="space-y-3">
              {navGroup.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {content.commandPalette.groups.navigation}
                  </p>
                  {navGroup.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.action}
                        className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm text-zinc-700 transition-colors hover:bg-emerald-500/10 hover:text-emerald-900 dark:text-zinc-300 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-200"
                      >
                        <Icon className="h-4 w-4 text-emerald-700/70 dark:text-emerald-400/80" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {actionGroup.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {content.commandPalette.groups.actions}
                  </p>
                  {actionGroup.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.action}
                        className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm text-zinc-700 transition-colors hover:bg-emerald-500/10 hover:text-emerald-900 dark:text-zinc-300 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-200"
                      >
                        <Icon className="h-4 w-4 text-emerald-700/70 dark:text-emerald-400/80" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
