import { Mail, Clock, HelpCircle, Smartphone } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HtmlLang } from "@/components/HtmlLang";
import { StampReveal, FadeUp } from "@/components/StampReveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function SupportPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const s = dict.supportPage;

  return (
    <>
      <HtmlLang locale={locale} />
      <Header locale={locale} dict={dict} page="support" />
      <main>
        <section className="relative overflow-hidden border-b border-hairline">
          <div className="clinical-grid absolute inset-0 opacity-60" aria-hidden />
          <div className="relative mx-auto max-w-3xl px-5 pt-16 pb-12 sm:px-8 lg:pt-20">
            <StampReveal>
              <span className="stamp-mono inline-flex items-center gap-2 rounded-md border border-ochre/40 px-3 py-1.5 text-[0.7rem] font-semibold tracking-wide text-ochre">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-ochre" />
                {s.badge}
              </span>
            </StampReveal>
            <FadeUp delay={0.06}>
              <h1 className="mt-6 font-serif text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
                {s.title}
              </h1>
            </FadeUp>
            <FadeUp delay={0.12}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                {s.lede}
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          {/* Contact card */}
          <FadeUp>
            <div className="overflow-hidden rounded-2xl border border-hairline bg-surface">
              <div className="grid gap-px bg-hairline sm:grid-cols-[1.4fr_1fr]">
                <div className="bg-surface p-5 sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green/25 bg-green/8 text-green">
                    <Mail className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <h2 className="mt-5 font-serif text-2xl font-semibold tracking-[-0.01em] text-ink">
                    {s.contactHeading}
                  </h2>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                    {s.contactBody}
                  </p>
                  <a
                    href={`mailto:${s.contactEmail}`}
                    className="stamp-mono mt-5 inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm text-paper transition-transform hover:-translate-y-0.5"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.8} />
                    {s.contactEmail}
                  </a>
                </div>
                <div className="flex flex-col justify-center gap-3 bg-surface p-5 sm:p-7">
                  <div className="flex items-center gap-2.5 text-ink-soft">
                    <Clock className="h-4 w-4 text-green" strokeWidth={1.8} />
                    <span className="text-sm">{s.responseNote}</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* FAQ */}
          <div className="mt-16">
            <FadeUp>
              <div className="flex items-center gap-2.5">
                <HelpCircle className="h-5 w-5 text-green" strokeWidth={1.8} />
                <h2 className="font-serif text-2xl font-semibold tracking-[-0.01em] text-ink">
                  {s.faqHeading}
                </h2>
              </div>
            </FadeUp>
            <div className="mt-6 space-y-px overflow-hidden rounded-2xl border border-hairline bg-hairline">
              {s.faqs.map((f, i) => (
                <FadeUp key={i} delay={Math.min(i, 4) * 0.04}>
                  <details className="group bg-paper" name="faq">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
                      <span className="font-serif text-lg font-medium tracking-[-0.01em] text-ink">
                        {f.q}
                      </span>
                      <span aria-hidden className="stamp-mono shrink-0 text-xl text-ochre transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="px-6 pb-6 -mt-1 text-[0.95rem] leading-relaxed text-ink-soft">
                      {f.a}
                    </p>
                  </details>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div className="mt-16">
            <FadeUp>
              <div className="flex items-center gap-2.5">
                <Smartphone className="h-5 w-5 text-green" strokeWidth={1.8} />
                <h2 className="font-serif text-2xl font-semibold tracking-[-0.01em] text-ink">
                  {s.requirementsHeading}
                </h2>
              </div>
            </FadeUp>
            <FadeUp delay={0.06}>
              <ul className="prose-carta mt-5">
                {s.requirements.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
