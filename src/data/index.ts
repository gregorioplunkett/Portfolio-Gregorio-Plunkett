import { en } from "./en";
import { es } from "./es";
import type { Locale, PortfolioContent } from "./types";

export const dictionaries: Record<Locale, PortfolioContent> = {
  es,
  en,
};

export * from "./types";
