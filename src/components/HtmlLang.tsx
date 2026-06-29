"use client";

import { useEffect } from "react";
import type { Locale } from "@/i18n/config";
import { htmlLang } from "@/i18n/config";

/** Sets <html lang> to the active locale for static-exported pages. */
export function HtmlLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = htmlLang[locale];
  }, [locale]);
  return null;
}
