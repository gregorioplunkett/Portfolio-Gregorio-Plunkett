"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const { locale, setLocale, content } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "#about", label: content.nav.about },
    ...(content.experience.items.length > 0
      ? [{ href: "#experience", label: content.nav.experience }]
      : []),
    { href: "#stack", label: content.nav.stack },
    { href: "#projects", label: content.nav.projects },
    { href: "#contact", label: content.nav.contact },
  ];

  const initials = content.profile.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-950/10 bg-[#fafcfb]/85 backdrop-blur-md dark:border-emerald-500/15 dark:bg-[#070d0a]/85">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-600/30 bg-emerald-600/10 font-mono text-xs font-bold text-emerald-800 transition-colors group-hover:border-emerald-600/60 group-hover:bg-emerald-600/15 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300 dark:group-hover:border-emerald-400/60">
            {initials || "DV"}
          </span>
          <span className="hidden sm:inline">{content.profile.name}</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm text-zinc-600 transition-colors hover:bg-emerald-500/10 hover:text-emerald-800 dark:text-zinc-400 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label={content.nav.commandHint}
            className="hidden items-center gap-1.5 rounded-lg border border-emerald-950/15 bg-white px-2.5 py-1.5 font-mono text-xs text-zinc-500 transition-colors hover:border-emerald-600/40 hover:text-emerald-800 dark:border-emerald-500/20 dark:bg-[#0c1511] dark:text-zinc-400 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300 sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </button>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-emerald-950/15 bg-emerald-950/5 p-0.5 text-xs font-medium dark:border-emerald-500/20 dark:bg-[#0c1511]"
          >
            <button
              type="button"
              onClick={() => setLocale("es")}
              aria-pressed={locale === "es"}
              className={`rounded-md px-2 py-1 transition-colors ${
                locale === "es"
                  ? "bg-emerald-700 text-white shadow-xs dark:bg-emerald-400 dark:text-emerald-950"
                  : "text-zinc-600 hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded-md px-2 py-1 transition-colors ${
                locale === "en"
                  ? "bg-emerald-700 text-white shadow-xs dark:bg-emerald-400 dark:text-emerald-950"
                  : "text-zinc-600 hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-950/15 bg-white text-zinc-700 transition-colors hover:border-emerald-600/40 hover:bg-emerald-500/10 hover:text-emerald-800 dark:border-emerald-500/20 dark:bg-[#0c1511] dark:text-zinc-300 dark:hover:border-emerald-400/40 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
          >
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="block h-4 w-4 dark:hidden" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-950/15 bg-white text-zinc-700 transition-colors hover:bg-emerald-500/10 dark:border-emerald-500/20 dark:bg-[#0c1511] dark:text-zinc-300 dark:hover:bg-emerald-400/10 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-emerald-950/10 bg-[#fafcfb] px-4 py-3 dark:border-emerald-500/15 dark:bg-[#070d0a] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-emerald-500/10 hover:text-emerald-800 dark:text-zinc-300 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
