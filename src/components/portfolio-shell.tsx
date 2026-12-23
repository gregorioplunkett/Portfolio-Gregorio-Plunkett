"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { TechStack } from "@/components/tech-stack";
import { Projects } from "@/components/projects";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";
import { ScrollProgress } from "@/components/scroll-progress";
import { BasketballGame } from "@/components/basketball-game";
import { BackToTop } from "@/components/back-to-top";
import { useLanguage } from "@/context/language-context";

export function PortfolioShell() {
  const { locale } = useLanguage();
  const [commandOpen, setCommandOpen] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setCommandOpen(false);
        setGameOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg transition-colors">
      <ScrollProgress />
      <Navbar
        onOpenCommandPalette={() => setCommandOpen(true)}
        onOpenGame={() => setGameOpen(true)}
      />
      <main key={locale} className="flex-1">
        <Hero />
        <About />
        <Experience />
        <TechStack />
        <Projects />
      </main>
      <Footer />
      <BackToTop />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
      <BasketballGame open={gameOpen} onClose={() => setGameOpen(false)} />
    </div>
  );
}
