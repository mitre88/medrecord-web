# Web design research — MedRecord product site

## Goal

A product site whose first duty is to host the App Store-required Privacy
Policy and Support URLs, wrapped in a landing page that feels like the app
rather than a generic SaaS template.

## References studied

We looked at landing pages that win on restraint and typographic confidence
rather than gradients and stock 3D:

- **Things (Cultured Code)** — premium calm, generous whitespace, a single
  hero device, content that breathes. Took: the unhurried vertical rhythm and
  one-device hero rather than a busy carousel.
- **Linear** — technical minimalism, tight type scale, dark-first surfaces.
  Took: the trust-strip of small factual tokens under the hero CTA.
- **Tot (Iconfactory)** — ultra-minimal, one idea per screen. Took: the
  discipline of not adding a section unless it earns its place.
- **Darkroom** — product shots presented with craft. Took: device framing with
  a layered, slightly rotated second screen for depth.
- **Apple product pages** — the bar for "premium." Took: large editorial
  headline, a calm color field, and motion only on entrance.

## Direction chosen

Editorial / clinical, not SaaS. The app already has a strong identity — "Carta
Clínica," a high-end paper medical chart — so the site extends it rather than
inventing a new look:

- **Type**: Newsreader (editorial serif) for headlines and section heads;
  Spline Sans Mono for clinical data, stamps, and counters; SF Pro / system for
  body. This is the app's exact pairing.
- **Color**: one dominant petroleum green, one ochre stamp accent, on bone
  paper. Both light and dark are first-class; dark is the app's native mood.
- **Texture**: a faint millimeter-paper grid (the app's `ClinicalGrid`) behind
  hero, How-it-works, and footer — atmosphere instead of a flat fill.
- **Motion**: the app's signature "stamp/seal" reveal (scale + ink-bleed blur)
  on scroll-in, plus a quieter fade-up for lists. One idea, used consistently.

## Hero pattern

Asymmetric two-column: editorial headline with an ochre hand-drawn underline on
the key phrase, a factual trust-strip (AES-256 / on-device / no servers / no
tracking), the App Store badge, and a layered pair of device frames showing the
real app in the matching theme. A rotated ochre "iOS 26 ready" seal anchors the
composition.

## Decisions that matter for App Store review

- Privacy and Support are real, indexable pages with hand-written, accurate
  copy — not boilerplate.
- All page text is present in the static HTML and remains visible even with
  JavaScript disabled, so a reviewer or validator never hits a blank policy.
- The contact email is a single editable constant so it is trivial to point at
  a monitored inbox before review.
