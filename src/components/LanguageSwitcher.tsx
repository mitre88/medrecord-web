"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Globe, Check } from "lucide-react";
import {
  locales,
  localeNames,
  localeShort,
  localizedPath,
  type Locale,
} from "@/i18n/config";

export function LanguageSwitcher({
  locale,
  page,
  label,
}: {
  locale: Locale;
  page: string; // "", "privacy", "support", "terms"
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={`${label} — ${localeShort[locale]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 items-center gap-1.5 rounded-lg border border-hairline px-2.5 text-ink-soft transition-colors hover:border-green hover:text-green"
      >
        <Globe className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.8} />
        <span className="stamp-mono text-xs font-medium">{localeShort[locale]}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-11 z-50 w-44 overflow-hidden rounded-xl border border-hairline bg-surface shadow-[0_18px_50px_-20px_rgba(14,77,69,0.5)]"
        >
          {locales.map((l) => {
            const active = l === locale;
            return (
              <Link
                key={l}
                role="menuitem"
                href={localizedPath(l, page)}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 text-sm transition-colors hover:bg-paper ${
                  active ? "text-green" : "text-ink"
                }`}
              >
                <span>{localeNames[l]}</span>
                {active ? <Check className="h-4 w-4" strokeWidth={2} /> : null}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
