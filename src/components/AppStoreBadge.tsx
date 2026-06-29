import type { Locale } from "@/i18n/config";

// Canonical App Store URL for MedRecord (App ID 6761343112).
// Resolves once the app is approved; forward-compatible before then.
export const APP_STORE_URL = "https://apps.apple.com/app/id6761343112";

// Localized small line. "App Store" stays as the untranslated brand name.
const badgeSmall: Record<Locale, string> = {
  en: "Download on the",
  es: "Descárgala en el",
  fr: "Télécharger sur l'",
};

export function AppStoreBadge({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 rounded-2xl bg-ink px-5 py-3 text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_color-mix(in_srgb,var(--ink)_70%,transparent)] ${className}`}
    >
      <svg viewBox="0 0 22.773 22.773" className="h-7 w-7 fill-paper" aria-hidden>
        <path d="M15.769 0c.053 0 .106 0 .162 0 .13 1.606-.483 2.806-1.228 3.675-.731.863-1.732 1.7-3.351 1.573-.108-1.583.506-2.694 1.25-3.561C13.292.879 14.557.16 15.769 0z" />
        <path d="M20.67 16.716c0 .016 0 .03 0 .045-.455 1.378-1.104 2.559-1.896 3.655-.723.995-1.609 2.334-3.191 2.334-1.367 0-2.275-.879-3.676-.903-1.482-.024-2.297.735-3.652.926-.155 0-.31 0-.462 0-.995-.144-1.798-.932-2.383-1.642-1.725-2.098-3.058-4.808-3.306-8.276 0-.54 0-1.078 0-1.618.105-2.48 1.311-4.496 2.914-5.474.846-.52 2.009-.963 3.304-.765.555.086 1.122.276 1.619.464.471.181 1.06.502 1.618.485.378-.011.754-.208 1.135-.347 1.116-.403 2.21-.865 3.652-.648 1.733.262 2.963 1.032 3.723 2.22-1.466.933-2.625 2.339-2.427 4.74.176 2.181 1.444 3.457 3.158 4.073z" />
      </svg>
      <span className="flex flex-col text-left leading-none">
        <span className="text-[0.62rem] tracking-wide opacity-90">
          {badgeSmall[locale]}
        </span>
        <span className="font-serif text-lg font-semibold leading-tight tracking-[-0.01em]">
          App Store
        </span>
      </span>
    </a>
  );
}
