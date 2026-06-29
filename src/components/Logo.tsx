import { localizedPath, type Locale } from "@/i18n/config";
import Link from "next/link";

/**
 * The MedRecord mark — a "sealed clinical record": a folded-corner chart
 * on a petroleum field, stamped with a single ochre seal. One idea:
 * the confidential record. Survives in monochrome and reads at 32px.
 * Mirrors the app's square ink-monogram + ochre stamp identity.
 */
export function Mark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label="MedRecord"
      className={className}
    >
      <rect width="100" height="100" rx="23" fill="var(--clinical-green)" />
      <rect
        x="0.5"
        y="0.5"
        width="99"
        height="99"
        rx="22.5"
        stroke="var(--ink)"
        strokeOpacity="0.12"
      />
      {/* Document body with a folded top-right corner */}
      <path
        d="M33 27 H55 L71 43 V73 H33 Z"
        fill="var(--paper-bg)"
      />
      <path d="M55 27 L71 43 H55 Z" fill="var(--paper-surface)" />
      <path d="M55 27 L71 43" stroke="var(--clinical-green)" strokeOpacity="0.25" strokeWidth="1.5" />
      {/* Chart lines */}
      <rect x="40" y="50" width="24" height="2.4" rx="1.2" fill="var(--clinical-green)" />
      <rect x="40" y="57" width="24" height="2.4" rx="1.2" fill="var(--clinical-green)" />
      <rect x="40" y="64" width="14" height="2.4" rx="1.2" fill="var(--clinical-green)" />
      {/* The ochre confidential seal */}
      <circle cx="61" cy="65.2" r="4.6" fill="var(--stamp-ochre)" />
    </svg>
  );
}

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link
      href={localizedPath(locale, "")}
      className="group flex items-center gap-2.5"
      aria-label="MedRecord — home"
    >
      <Mark size={34} className="transition-transform duration-300 group-hover:-rotate-3" />
      <span className="font-serif text-[1.35rem] font-semibold tracking-[-0.01em] text-ink">
        MedRecord
      </span>
    </Link>
  );
}
