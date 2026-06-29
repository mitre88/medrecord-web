export const locales = ["en", "es", "fr"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Locales that carry a URL prefix. English is served at the root.
export const prefixedLocales = ["es", "fr"] as const;

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
};

export const localeShort: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  fr: "FR",
};

export const htmlLang: Record<Locale, string> = {
  en: "en",
  es: "es",
  fr: "fr",
};

// Build a locale-aware path. English → no prefix; es/fr → /es, /fr.
export function localizedPath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const segment = clean ? `/${clean}` : "";
  if (locale === "en") return segment || "/";
  return `/${locale}${segment}`;
}
