import pt from "@/messages/pt.json";
import en from "@/messages/en.json";
import type { Locale } from "@/data/site";

export type Dictionary = typeof pt;

const dictionaries: Record<Locale, Dictionary> = {
  pt,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.pt;
}
