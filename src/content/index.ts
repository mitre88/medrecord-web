import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";

const dictionaries: Record<Locale, Dictionary> = { en, es, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}
