# MedRecord — Product Website

The marketing and legal site for **MedRecord**, an encrypted, on-device
medical-records app for clinicians. Its primary job is to host the live
**Privacy Policy** and **Support** pages the App Store requires, alongside a
product landing page.

## Stack

- **Next.js 15** (App Router, TypeScript, static export)
- **Tailwind CSS 4** (CSS-first tokens)
- **Framer Motion** (the "stamp/seal" scroll reveal, mirroring the app)
- **next-themes** (light + dark, system default)
- **Newsreader** (editorial serif) + **Spline Sans Mono** (clinical data) + SF Pro / system body
- **lucide-react** icons

## Design language — "Carta Clínica"

The site mirrors the app's identity: petroleum-green ink on bone paper with a
sparing ochre stamp, a faint millimeter-paper grid, editorial serif headings,
and tabular monospace for data. Tokens are kept 1:1 with the app's palette.

| Token | Light | Dark |
|-------|-------|------|
| Clinical green | `#0E4D45` | `#5FD0BE` |
| Ochre stamp | `#C8682B` | `#E8945A` |
| Paper | `#F1F0E9` | `#0E1310` |
| Surface | `#F8F7F1` | `#18211E` |
| Ink | `#1C2522` | `#E6E3DA` |

## Languages

English (root), Spanish (`/es`), French (`/fr`). English is served without a
prefix; the others are prefixed. The legal copy is translated by hand, not
machine-translated.

## Routes

| Page | English | Spanish | French |
|------|---------|---------|--------|
| Landing | `/` | `/es` | `/fr` |
| Privacy Policy | `/privacy` | `/es/privacy` | `/fr/privacy` |
| Support | `/support` | `/es/support` | `/fr/support` |
| Terms | `/terms` | `/es/terms` | `/fr/terms` |

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export → ./out
npm run serve        # preview the static build on :4321
```

## Deploy

The site is a fully static export (`output: "export"`), so it runs unchanged on
Vercel or any static host (including GitHub Pages). The Privacy and Support
pages render their full text even with JavaScript disabled.

## Editing the contact email

The contact address shown on the Privacy and Support pages lives in one place —
`src/lib/site.ts` (`CONTACT_EMAIL`). Update it there and it changes everywhere.
