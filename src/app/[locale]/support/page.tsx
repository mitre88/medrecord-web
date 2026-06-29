import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SupportPage } from "@/components/pages/SupportPage";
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
  return buildMetadata(locale as Locale, "support");
}

export default async function LocaleSupport({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!prefixedLocales.includes(locale as (typeof prefixedLocales)[number])) {
    notFound();
  }
  return <SupportPage locale={locale as Locale} dict={getDictionary(locale as Locale)} />;
}
