import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";
import { getDictionary } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("en", "privacy");

export default function Privacy() {
  const dict = getDictionary("en");
  const p = dict.privacyPage;
  return (
    <LegalPage
      locale="en"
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
