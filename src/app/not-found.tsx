import Link from "next/link";
import { Mark } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-6">
      <div className="clinical-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative text-center">
        <Mark size={56} className="mx-auto" />
        <p className="stamp-mono mt-8 text-sm text-ochre">EXP. Nº 404 · NOT ON FILE</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
          This record doesn&apos;t exist.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          The page you were looking for isn&apos;t here. It may have been moved, or
          never filed in the first place.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm text-paper transition-transform hover:-translate-y-0.5"
        >
          Back to MedRecord
        </Link>
      </div>
    </main>
  );
}
