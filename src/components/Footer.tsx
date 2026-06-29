import Link from "next/link";
import { Mark } from "@/components/Logo";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { COPYRIGHT_HOLDER } from "@/lib/site";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-hairline">
      <div className="clinical-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Mark size={30} />
              <span className="font-serif text-xl font-semibold tracking-[-0.01em] text-ink">
                MedRecord
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {dict.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="field-label mb-3">{dict.footer.productHeading}</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={localizedPath(locale, "")}
                  className="text-ink-soft transition-colors hover:text-green"
                >
                  {dict.footer.links.features}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath(locale, "support")}
                  className="text-ink-soft transition-colors hover:text-green"
                >
                  {dict.footer.links.support}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="field-label mb-3">{dict.footer.legalHeading}</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={localizedPath(locale, "privacy")}
                  className="text-ink-soft transition-colors hover:text-green"
                >
                  {dict.footer.links.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath(locale, "terms")}
                  className="text-ink-soft transition-colors hover:text-green"
                >
                  {dict.footer.links.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="carta-rule mt-12 mb-6 opacity-50" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-ink-soft sm:flex-row sm:items-center">
          <p className="stamp-mono">
            © {year} {COPYRIGHT_HOLDER}. {dict.footer.rights}
          </p>
          <p>{dict.footer.builtIn}</p>
        </div>
      </div>
    </footer>
  );
}
