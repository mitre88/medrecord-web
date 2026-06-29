import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/pages/LegalPage";
import { getDictionary } from "@/content";
import { buildMetadata } from "@/lib/metadata";
import { prefixedLocales, type Locale } from "@/i18n/config";

export function generateStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale as Locale, "privacy");
}

export default async function LocalePrivacy({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!prefixedLocales.includes(locale as (typeof prefixedLocales)[number])) {
    notFound();
  }
  const dict = getDictionary(locale as Locale);
  const p = dict.privacyPage;
  return (
    <LegalPage
      locale={locale as Locale}
      dict={dict}
      page="privacy"
      badge={p.badge}
      title={p.title}
      updatedLabel={p.updatedLabel}
      updatedDate={p.updatedDate}
      lede={p.lede}
      sections={p.sections}
    />
  );
}
