import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";
import { getDictionary } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("en", "terms");

export default function Terms() {
  const dict = getDictionary("en");
  const t = dict.termsPage;
  return (
    <LegalPage
      locale="en"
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
