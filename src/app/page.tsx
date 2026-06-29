import type { Metadata } from "next";
import { LandingPage } from "@/components/pages/LandingPage";
import { getDictionary } from "@/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("en", "home");

export default function Home() {
  return <LandingPage locale="en" dict={getDictionary("en")} />;
}
