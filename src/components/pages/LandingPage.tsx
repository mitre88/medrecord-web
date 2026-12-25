import Link from "next/link";
import { ArrowDown, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HtmlLang } from "@/components/HtmlLang";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import { ThemedShot } from "@/components/ThemedShot";
import { FeatureIcon } from "@/components/FeatureIcon";
import { StampReveal, FadeUp } from "@/components/StampReveal";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

const S = {
  patientLight: "/screenshots/02_patient_detail_light.png",
  patientDark: "/screenshots/05_patient_detail_dark.png",
  listLight: "/screenshots/01_patient_list_light.png",
  listDark: "/screenshots/06_patient_list_dark.png",
  recLight: "/screenshots/03_recording_light.png",
  recDark: "/screenshots/07_recording_dark.png",
  setLight: "/screenshots/04_settings_light.png",
  setDark: "/screenshots/08_settings_dark.png",
};

export function LandingPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <HtmlLang locale={locale} />
      <Header locale={locale} dict={dict} page="" />
      <main>
        {/* ───────────────────────── HERO ───────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="clinical-grid absolute inset-0 opacity-70" aria-hidden />
          <div
            className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-[0.07] blur-3xl"
            style={{ background: "var(--clinical-green)" }}
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-24 lg:pb-28">
            {/* Copy column */}
            <div>
              <StampReveal>
                <span className="stamp-mono inline-flex items-center gap-2 rounded-md border border-ochre/40 px-3 py-1.5 text-[0.7rem] font-semibold tracking-wide text-ochre">
                  <span className="h-1.5 w-1.5 rounded-[1px] bg-ochre" />
                  {dict.hero.recordStamp}
                </span>
              </StampReveal>

              <FadeUp delay={0.05}>
                <p className="field-label mt-7">{dict.hero.eyebrow}</p>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="mt-3 font-serif text-[min(12.5vw,2.7rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl">
                  {dict.hero.titleLead}{" "}
                  <span className="relative whitespace-nowrap text-green">
                    {dict.hero.titleAccent}
                    <svg
                      className="absolute -bottom-2 left-0 w-full"
                      viewBox="0 0 300 12"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden
                    >
                      <path
                        d="M2 8C60 3 140 2 298 6"
                        stroke="var(--stamp-ochre)"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  <span className="block sm:inline">{dict.hero.titleTail}</span>
                </h1>
              </FadeUp>

              <FadeUp delay={0.18}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
                  {dict.hero.subtitle}
                </p>
              </FadeUp>

              <FadeUp delay={0.26}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <AppStoreBadge locale={locale} />
                  <Link
                    href="#privacy"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-green"
                  >
                    {dict.hero.ctaSecondary}
                    <ArrowDown className="h-4 w-4" strokeWidth={2} />
                  </Link>
                </div>
              </FadeUp>

              <FadeUp delay={0.32}>
                <p className="stamp-mono mt-5 text-xs text-ink-soft">
                  {dict.hero.availability}
                </p>
              </FadeUp>

              {/* Trust strip */}
              <FadeUp delay={0.4}>
                <dl className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {dict.trust.items.map((it) => (
                    <div key={it.label} className="bg-paper px-2 py-3.5">
                      <dt className="field-label wrap-anywhere">{it.label}</dt>
                      <dd className="stamp-mono mt-1 text-lg font-medium text-green">
                        {it.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </FadeUp>
            </div>

            {/* Device column */}
            <div className="relative flex justify-center lg:justify-end">
              <StampReveal delay={0.15} className="relative">
                {/* secondary phone behind */}
                <div
                  className="absolute -left-24 top-16 hidden rotate-[-8deg] opacity-90 sm:block"
                  aria-hidden
                >
                  <ThemedShot
                    light={S.recLight}
                    dark={S.recDark}
                    alt=""
                    width={210}
                  />
                </div>
                <div className="relative z-10 rotate-[2deg]">
                  <ThemedShot
                    light={S.patientLight}
                    dark={S.patientDark}
                    alt="MedRecord patient record screen"
                    width={290}
                    className="max-w-[calc(100vw-2.5rem)]"
                    priority
                  />
                </div>
                {/* ochre seal */}
                <div className="stamp-mono absolute -bottom-3 right-2 z-20 grid h-16 w-16 rotate-[-10deg] place-items-center rounded-full border-2 border-ochre bg-paper text-center text-[0.6rem] font-semibold uppercase leading-tight text-ochre">
                  iOS 26
                  <br />
                  ready
                </div>
              </StampReveal>
            </div>
          </div>
        </section>

        {/* ──────────────────────── FEATURES ──────────────────────── */}
        <section id="features" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <FadeUp>
              <p className="field-label">{dict.features.eyebrow}</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.1] tracking-[-0.015em] text-ink sm:text-[2.6rem]">
                {dict.features.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                {dict.features.intro}
              </p>
            </FadeUp>
          </div>

          {/* Clinical form-grid: cells divided by hairlines, like a chart sheet */}
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {dict.features.items.map((f, i) => (
              <FadeUp key={f.title} delay={i * 0.06}>
                <div className="group h-full bg-paper p-7 transition-colors hover:bg-surface">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green/25 bg-green/8 text-green transition-transform duration-300 group-hover:-translate-y-0.5">
                    <FeatureIcon name={f.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold tracking-[-0.01em] text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                    {f.body}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* ─────────────────────── HOW IT WORKS ─────────────────────── */}
        <section className="relative overflow-hidden border-y border-hairline bg-surface/60">
          <div className="clinical-grid absolute inset-0 opacity-50" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
            <div className="flex justify-center lg:justify-start">
              <StampReveal>
                <ThemedShot
                  light={S.recLight}
                  dark={S.recDark}
                  alt="MedRecord consultation recording screen"
                  width={270}
                />
              </StampReveal>
            </div>

            <div>
              <FadeUp>
                <p className="field-label">{dict.how.eyebrow}</p>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.1] tracking-[-0.015em] text-ink sm:text-[2.6rem]">
                  {dict.how.title}
                </h2>
              </FadeUp>

              <ol className="mt-10 space-y-px overflow-hidden rounded-2xl border border-hairline bg-hairline">
                {dict.how.steps.map((step, i) => (
                  <FadeUp
                    as="li"
                    key={step.title}
                    delay={i * 0.08}
                    className="flex gap-5 bg-paper p-6 sm:p-7"
                  >
                    <span className="stamp-mono shrink-0 text-2xl font-semibold text-ochre">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold tracking-[-0.01em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">
                        {step.body}
                      </p>
                    </div>
                  </FadeUp>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ───────────────── PRIVACY (high-impact band) ───────────────── */}
        <section
          id="privacy"
          className="relative overflow-hidden"
          style={{ background: "#0A3A34", color: "#F1F0E9" }}
        >
          <div
            className="absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(241,240,233,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(241,240,233,0.4) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-32">
            <div>
              <FadeUp>
                <span
                  className="stamp-mono inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[0.7rem] font-semibold tracking-wide"
                  style={{ border: "1px solid rgba(232,148,90,0.6)", color: "#E8945A" }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.2} />
                  {dict.privacyBlock.eyebrow}
                </span>
              </FadeUp>
              <FadeUp delay={0.08}>
                <h2 className="mt-6 font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.015em] sm:text-[2.7rem]">
                  {dict.privacyBlock.title}
                </h2>
              </FadeUp>
              <FadeUp delay={0.16}>
                <p
                  className="mt-6 max-w-xl text-lg leading-relaxed"
                  style={{ color: "rgba(241,240,233,0.78)" }}
                >
                  {dict.privacyBlock.body}
                </p>
              </FadeUp>
              <ul className="mt-8 space-y-3.5">
                {dict.privacyBlock.points.map((p, i) => (
                  <FadeUp
                    as="li"
                    key={i}
                    delay={0.2 + i * 0.06}
                    className="flex gap-3 text-[0.97rem] leading-relaxed"
                  >
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0"
                      strokeWidth={2}
                      style={{ color: "#E8945A" }}
                    />
                    <span style={{ color: "rgba(241,240,233,0.92)" }}>{p}</span>
                  </FadeUp>
                ))}
              </ul>
            </div>

            {/* The "0 bytes" stamp + settings phone */}
            <div className="flex flex-col items-center gap-8">
              <StampReveal>
                <div
                  className="w-full max-w-xs rounded-2xl p-7 text-center"
                  style={{
                    background: "rgba(241,240,233,0.06)",
                    border: "1px solid rgba(241,240,233,0.16)",
                  }}
                >
                  <p
                    className="field-label"
                    style={{ color: "rgba(241,240,233,0.65)" }}
                  >
                    {dict.privacyBlock.cardLabel}
                  </p>
                  <p
                    className="stamp-mono mt-3 text-5xl font-semibold"
                    style={{ color: "#E8945A" }}
                  >
                    {dict.privacyBlock.cardValue}
                  </p>
                  <div
                    className="mx-auto mt-4 h-px w-16"
                    style={{ background: "rgba(241,240,233,0.25)" }}
                  />
                  <p
                    className="mt-4 text-sm italic"
                    style={{ color: "rgba(241,240,233,0.7)", fontFamily: "var(--font-serif)" }}
                  >
                    {dict.privacyBlock.cardNote}
                  </p>
                </div>
              </StampReveal>
            </div>
          </div>
        </section>

        {/* ─────────────────────── FINAL CTA ─────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="clinical-grid absolute inset-0 opacity-60" aria-hidden />
          <div className="relative mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 lg:py-32">
            <StampReveal>
              <h2 className="font-serif text-3xl font-semibold leading-[1.1] tracking-[-0.015em] text-ink sm:text-5xl">
                {dict.finalCta.title}
              </h2>
            </StampReveal>
            <FadeUp delay={0.1}>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                {dict.finalCta.body}
              </p>
            </FadeUp>
            <FadeUp delay={0.18}>
              <div className="mt-10 flex flex-col items-center gap-4">
                <AppStoreBadge locale={locale} />
                <p className="stamp-mono text-xs text-ink-soft">{dict.finalCta.note}</p>
              </div>
            </FadeUp>
            <FadeUp delay={0.24}>
              <div className="mt-10 flex items-center justify-center gap-6 text-sm">
                <Link
                  href={localizedPath(locale, "privacy")}
                  className="text-ink-soft underline-offset-4 transition-colors hover:text-green hover:underline"
                >
                  {dict.footer.links.privacy}
                </Link>
                <Link
                  href={localizedPath(locale, "support")}
                  className="text-ink-soft underline-offset-4 transition-colors hover:text-green hover:underline"
                >
                  {dict.footer.links.support}
                </Link>
              </div>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
