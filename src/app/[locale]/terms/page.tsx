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
  return buildMetadata(locale as Locale, "terms");
}

export default async function LocaleTerms({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!prefixedLocales.includes(locale as (typeof prefixedLocales)[number])) {
    notFound();
  }
  const dict = getDictionary(locale as Locale);
  const t = dict.termsPage;
  return (
    <LegalPage
      locale={locale as Locale}
      dict={dict}
      page="terms"
      badge={t.badge}
      title={t.title}
      updatedLabel={t.updatedLabel}
      updatedDate={t.updatedDate}
      lede={t.lede}
      sections={t.sections}
    />
  );
}
