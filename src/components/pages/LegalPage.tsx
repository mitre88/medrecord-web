import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HtmlLang } from "@/components/HtmlLang";
import { StampReveal, FadeUp } from "@/components/StampReveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary, LegalSection } from "@/i18n/types";

export function LegalPage({
  locale,
  dict,
  page,
  badge,
  title,
  updatedLabel,
  updatedDate,
  lede,
  sections,
}: {
  locale: Locale;
  dict: Dictionary;
  page: "privacy" | "terms";
  badge: string;
  title: string;
  updatedLabel: string;
  updatedDate: string;
  lede: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <HtmlLang locale={locale} />
      <Header locale={locale} dict={dict} page={page} />
      <main>
        {/* Masthead */}
        <section className="relative overflow-hidden border-b border-hairline">
          <div className="clinical-grid absolute inset-0 opacity-60" aria-hidden />
          <div className="relative mx-auto max-w-3xl px-5 pt-16 pb-12 sm:px-8 lg:pt-20">
            <StampReveal>
              <span className="stamp-mono inline-flex items-center gap-2 rounded-md border border-ochre/40 px-3 py-1.5 text-[0.7rem] font-semibold tracking-wide text-ochre">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-ochre" />
                {badge}
              </span>
            </StampReveal>
            <FadeUp delay={0.06}>
              <h1 className="mt-6 font-serif text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
                {title}
              </h1>
            </FadeUp>
            <FadeUp delay={0.12}>
              <p className="stamp-mono mt-3 text-xs text-ink-soft">
                {updatedLabel}: {updatedDate}
              </p>
            </FadeUp>
            <FadeUp delay={0.18}>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">{lede}</p>
            </FadeUp>
          </div>
        </section>

        {/* Body */}
        <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <div className="prose-carta">
            {sections.map((sec, i) => (
              <FadeUp key={i} delay={Math.min(i, 4) * 0.03}>
                <div className="scroll-mt-24">
                  <h2>{sec.heading}</h2>
                  {sec.paras?.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul>
                      {sec.bullets.map((b, k) => (
                        <li key={k}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>
        </section>
      </main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
