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

export function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#fafcfb] text-zinc-950 transition-colors dark:bg-[#070d0a] dark:text-zinc-50">
      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <TechStack />
        <Projects />
      </main>
      <Footer />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </div>
  );
}
