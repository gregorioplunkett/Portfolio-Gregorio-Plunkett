"use client";

import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Command, Home, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { BasketballIcon } from "@/components/basketball-game";

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenGame: () => void;
}

export function Navbar({ onOpenCommandPalette, onOpenGame }: NavbarProps) {
  const { locale, setLocale, content } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  const navItems = useMemo(
    () => [
      { href: "#about", label: content.nav.about },
      ...(content.experience.items.length > 0
        ? [{ href: "#experience", label: content.nav.experience }]
        : []),
      { href: "#stack", label: content.nav.stack },
      { href: "#projects", label: content.nav.projects },
      { href: "#contact", label: content.nav.contact },
    ],
    [content]
  );

  useEffect(() => {
    const ids = ["top", ...navItems.map((item) => item.href.slice(1))];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveHref(id === "top" ? "" : `#${id}`);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navItems, locale]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          aria-label={locale === "es" ? "Inicio" : "Home"}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-fg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-mint/70 text-navy transition-colors group-hover:bg-sage dark:bg-indigo/50 dark:text-mint dark:group-hover:bg-indigo/80">
            <Home className="h-4 w-4" />
          </span>
          <span className="hidden sm:inline">{content.profile.name}</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-fg"
                    : "text-fg-body hover:bg-accent-soft/60 hover:text-fg"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-lg border border-line bg-accent-soft"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label={content.nav.commandHint}
            className="hidden items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-line-strong hover:text-fg sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </button>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-line bg-surface-alt p-0.5 text-xs font-medium"
          >
            {(["es", "en"] as const).map((lang) => {
              const active = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  aria-pressed={active}
                  className={`relative rounded-md px-2 py-1 transition-colors ${
                    active ? "text-primary-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-primary shadow-xs"
                    />
                  )}
                  <span className="relative z-10 uppercase">{lang}</span>
                </button>
              );
            })}
          </div>

          <motion.button
            type="button"
            onClick={onOpenGame}
            whileHover={{ rotate: 18, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label={
              locale === "es"
                ? "Jugar tiro al aro"
                : "Play basketball mini-game"
            }
            title={
              locale === "es"
                ? "Tiro al aro (Easter Egg)"
                : "Hoop Shot (Easter Egg)"
            }
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-accent transition-colors hover:border-line-strong hover:bg-accent-soft hover:text-fg"
          >
            <BasketballIcon className="h-4 w-4" />
          </motion.button>

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-fg transition-colors hover:border-line-strong hover:bg-accent-soft"
          >
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="block h-4 w-4 dark:hidden" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-fg transition-colors hover:bg-accent-soft md:hidden"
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
          className="border-t border-line bg-bg px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-accent-soft text-fg"
                      : "text-fg-body hover:bg-accent-soft/60 hover:text-fg"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
