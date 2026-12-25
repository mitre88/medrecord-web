import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/config";
import { getDictionary } from "@/content";
import { SITE_NAME } from "@/lib/site";

export const sharedOpenGraph = {
  type: "website",
  siteName: SITE_NAME,
  images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
} satisfies Metadata["openGraph"];

type PageKey = "home" | "privacy" | "support" | "terms";

const pathFor: Record<PageKey, string> = {
  home: "",
  privacy: "privacy",
  support: "support",
  terms: "terms",
};

export function buildMetadata(locale: Locale, page: PageKey): Metadata {
  const dict = getDictionary(locale);
  const path = pathFor[page];

  const titles: Record<PageKey, string> = {
    home: dict.meta.title,
    privacy: `${dict.privacyPage.title}`,
    support: `${dict.supportPage.title}`,
    terms: `${dict.termsPage.title}`,
  };

  const canonical = localizedPath(locale, path);

  return {
    title: page === "home" ? dict.meta.title : titles[page],
    description: dict.meta.description,
    alternates: {
      canonical,
      languages: {
        en: localizedPath("en", path),
        es: localizedPath("es", path),
        fr: localizedPath("fr", path),
        "x-default": localizedPath("en", path),
      },
    },
    openGraph: {
      ...sharedOpenGraph,
      title: titles[page],
      description: dict.meta.description,
      url: canonical,
      locale: locale === "en" ? "en_US" : locale === "es" ? "es_MX" : "fr_FR",
    },
  };
}
