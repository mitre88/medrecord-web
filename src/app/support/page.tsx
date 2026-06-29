import type { Metadata } from "next";
import { SupportPage } from "@/components/pages/SupportPage";
import { getDictionary } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("en", "support");

export default function Support() {
  return <SupportPage locale="en" dict={getDictionary("en")} />;
}
