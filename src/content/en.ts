import type { Dictionary } from "@/i18n/types";
import { CONTACT_EMAIL, LAST_UPDATED } from "@/lib/site";

export const en: Dictionary = {
  meta: {
    title: "MedRecord — Private clinical records, kept on your device",
    description:
      "MedRecord is a medical-records app for clinicians. Patient files, consultations, and recordings stay encrypted on your iPhone. Transcription runs on-device. No servers, no tracking, no account.",
    ogAlt: "MedRecord — encrypted, on-device medical records for clinicians.",
  },
  nav: {
    features: "Features",
    privacy: "Privacy",
    support: "Support",
    terms: "Terms",
    themeLabel: "Toggle theme",
    langLabel: "Language",
  },
  hero: {
    recordStamp: "EXP. Nº 001 · CONFIDENTIAL",
    eyebrow: "The clinical chart, reimagined",
    titleLead: "Every consultation,",
    titleAccent: "on the record",
    titleTail: "and on your device.",
    subtitle:
      "MedRecord keeps patient files, consultation recordings, and transcriptions encrypted on your iPhone. Nothing is uploaded — because there are no servers to upload to.",
    ctaPrimary: "Download on the App Store",
    ctaSecondary: "How privacy works",
    availability: "Requires iPhone on iOS 26 or later.",
  },
  trust: {
    items: [
      { label: "Encryption", value: "AES-256" },
      { label: "Transcription", value: "On-device" },
      { label: "Our servers", value: "None" },
      { label: "Tracking", value: "Zero" },
    ],
  },
  features: {
    eyebrow: "What it does",
    title: "A complete chart, written the way clinicians think.",
    intro:
      "Built for the rhythm of a real consultation — record while you listen, structure afterward, retrieve in seconds.",
    items: [
      {
        icon: "FolderLock",
        title: "Patient files",
        body: "Complete records — demographics, history, contacts — encrypted at rest and unlocked only with Face ID.",
      },
      {
        icon: "Mic",
        title: "Consultation recording",
        body: "Capture the visit in high quality while you stay present with the patient. Audio never leaves the phone.",
      },
      {
        icon: "AudioLines",
        title: "On-device transcription",
        body: "Speech is transcribed locally using Apple's on-device recognizer. Recordings are never sent to a transcription service.",
      },
      {
        icon: "FileText",
        title: "Structured SOAP notes",
        body: "Turn a transcript into a structured Subjective / Objective / Assessment / Plan note, generated on-device.",
      },
      {
        icon: "CalendarDays",
        title: "Appointments",
        body: "Schedule and review visits through the native iOS calendar, with reminders that respect your day.",
      },
      {
        icon: "FileDown",
        title: "PDF export",
        body: "Produce a clean, print-ready record in a tap — yours to keep, share, or file.",
      },
    ],
  },
  how: {
    eyebrow: "The flow",
    title: "Three steps, start to chart.",
    steps: [
      {
        title: "Record the visit",
        body: "Open the patient, press record, and stay with them. The timer runs in a calm, legible readout — no fumbling.",
      },
      {
        title: "Transcribe & structure",
        body: "When you stop, the audio is transcribed on-device and organized into a working clinical note.",
      },
      {
        title: "Review, sign, export",
        body: "Refine the note, lock the record, and export a PDF — every byte still living only on your device.",
      },
    ],
  },
  privacyBlock: {
    eyebrow: "Privacy by architecture",
    title: "Your patients' data never leaves the device. There is nowhere for it to go.",
    body: "We did not build a privacy policy and then a product. We built a product that cannot betray it. There is no MedRecord server — no account, no cloud sync, no analytics. Patient records, audio, and transcripts are encrypted with AES-256 and stored only on your iPhone.",
    points: [
      "All records, audio, and transcripts encrypted with AES-256-GCM at rest.",
      "Speech transcription runs entirely on-device — audio is never sent to a third party.",
      "No analytics, no trackers, no third-party SDKs collecting data.",
      "No account and no cloud: nothing to breach, subpoena, or sell.",
    ],
    cardLabel: "Data leaving the device",
    cardValue: "0 bytes",
    cardNote: "Measured, not promised.",
  },
  finalCta: {
    title: "Keep the chart. Keep the trust.",
    body: "MedRecord gives you a faster consultation workflow without asking your patients to trust a server they can't see.",
    button: "Download on the App Store",
    note: "iPhone · iOS 26+ · English, Español, Français and more.",
  },
  footer: {
    tagline: "Encrypted, on-device clinical records for the modern practice.",
    productHeading: "Product",
    legalHeading: "Legal",
    links: {
      features: "Features",
      privacy: "Privacy Policy",
      support: "Support",
      terms: "Terms of Service",
    },
    rights: "All rights reserved.",
    builtIn: "Designed and built for clinicians.",
  },
  privacyPage: {
    badge: "Confidential by design",
    title: "Privacy Policy",
    updatedLabel: "Last updated",
    updatedDate: LAST_UPDATED,
    lede: "MedRecord was built around a single conviction: the most private medical record is the one that never leaves the doctor's device. This policy describes — accurately and without hedging — what the app does and does not do with data.",
    sections: [
      {
        heading: "The short version",
        paras: [
          "We do not collect any personal data. We have no servers, no account system, and no analytics. Everything you enter — patient files, audio recordings, and transcriptions — is encrypted and stored only on your iPhone. We cannot see it, and neither can anyone else.",
        ],
      },
      {
        heading: "Data we collect",
        paras: [
          "None. MedRecord does not transmit your data to us or to any third party, because there is no MedRecord backend to receive it. We hold no copy of your patient records.",
        ],
      },
      {
        heading: "Data stored on your device",
        paras: [
          "The information you create stays on the device where you create it:",
        ],
        bullets: [
          "Patient records — names, demographics, medical history, contact details, and optional profile photos.",
          "Consultation audio recordings.",
          "Transcriptions and the clinical notes derived from them.",
          "Appointments you schedule through the app.",
        ],
      },
      {
        heading: "How your data is protected",
        paras: [
          "All sensitive data is encrypted at rest using AES-256-GCM (Apple CryptoKit). The encryption key is generated on first launch, stored in the device Keychain, bound to that single device, and never leaves it in readable form.",
          "Access to the app can be protected with Face ID, Touch ID, or Optic ID, and the app auto-locks after a period of inactivity.",
        ],
      },
      {
        heading: "Microphone and speech recognition",
        paras: [
          "MedRecord requests microphone access only to record consultations, and speech-recognition access only to transcribe them. Transcription is configured to run on-device (on-device recognition is required); the recorded audio is not sent to Apple's servers or to any other third party for processing. If on-device recognition is unavailable on a device, transcription is simply not performed rather than falling back to a network service.",
        ],
      },
      {
        heading: "Other permissions",
        paras: [
          "The app may also ask for the following, each used only for the stated purpose and never to transmit data off the device:",
        ],
        bullets: [
          "Calendar — to create and manage appointment events on your device's calendar.",
          "Photo Library — to attach an optional profile photo to a patient record.",
          "Face ID / Touch ID — to authenticate and unlock the app.",
        ],
      },
      {
        heading: "Third parties",
        paras: [
          "There are none. MedRecord includes no advertising, no analytics, no crash-reporting, and no third-party SDKs that collect data. Nothing is shared, because nothing is sent.",
        ],
      },
      {
        heading: "Tracking",
        paras: [
          "MedRecord does not track you across apps or websites, and does not use the device advertising identifier. There is no profiling and no data linked to your identity on any server.",
        ],
      },
      {
        heading: "Children's privacy",
        paras: [
          "MedRecord is a professional tool intended for healthcare practitioners and is not directed to children. Because no data is collected by us, none is collected from anyone.",
        ],
      },
      {
        heading: "Your responsibility as a clinician",
        paras: [
          "Because patient data lives on your device, protecting it is shared between the app's encryption and your own device hygiene: use a device passcode and biometric lock, keep iOS updated, and use the app's export feature responsibly when sharing records. You remain the data controller for your patients' information under your local regulations.",
        ],
      },
      {
        heading: "Your rights and data deletion",
        paras: [
          "Because we never receive your data, there is nothing for us to delete on your behalf. You can delete any record inside the app, and deleting the app removes all of its local data. For any privacy question, contact us at the address below.",
        ],
      },
      {
        heading: "Changes to this policy",
        paras: [
          "If we update this policy, we will revise the date at the top of this page and publish the new version here before it takes effect.",
        ],
      },
      {
        heading: "Contact",
        paras: [
          `For any privacy inquiry, write to ${CONTACT_EMAIL}. We answer privacy requests within 48 hours.`,
        ],
      },
    ],
    contactEmail: CONTACT_EMAIL,
  },
  supportPage: {
    badge: "We ship fast and we listen",
    title: "Support",
    lede: "A real person reads every message. Tell us what's wrong, what's missing, or what you'd love to see.",
    contactHeading: "Get in touch",
    contactBody:
      "Email us and we'll respond within 48 hours. Please include your device model and iOS version — it helps us reproduce anything quickly.",
    contactEmail: CONTACT_EMAIL,
    responseNote: "Typical response time: under 48 hours.",
    faqHeading: "Frequently asked questions",
    faqs: [
      {
        q: "Where is my patient data stored?",
        a: "Only on your iPhone, encrypted with AES-256. MedRecord has no servers and never uploads your data, so there is no cloud copy anywhere.",
      },
      {
        q: "Does transcription send my recordings to the cloud?",
        a: "No. Speech is transcribed on-device using Apple's on-device recognizer. The audio never leaves your phone.",
      },
      {
        q: "What happens to my data if I delete the app?",
        a: "All local data is removed with the app. Because nothing is stored on a server, deleting the app deletes everything. Export any records you want to keep first.",
      },
      {
        q: "Can I move my records to a new iPhone?",
        a: "Use the PDF export to carry individual records across devices. Since there is no cloud sync, records do not transfer automatically — this is intentional, to keep data on a single trusted device.",
      },
      {
        q: "Why does the app need the microphone and speech permissions?",
        a: "The microphone is used to record consultations, and speech recognition is used to transcribe them on-device. Both are used only for that purpose.",
      },
      {
        q: "Is MedRecord suitable for regulated clinical use?",
        a: "MedRecord encrypts data at rest and keeps it on your device. You remain the data controller and are responsible for compliance with the regulations that apply to your practice. Contact us with specific compliance questions.",
      },
    ],
    requirementsHeading: "Requirements",
    requirements: [
      "iPhone running iOS 26 or later.",
      "Face ID, Touch ID, or a device passcode for app lock.",
      "Microphone and on-device speech recognition for transcription.",
    ],
  },
  termsPage: {
    badge: "Plain language",
    title: "Terms of Service",
    updatedLabel: "Last updated",
    updatedDate: LAST_UPDATED,
    lede: "These terms govern your use of the MedRecord app. We've kept them short and honest.",
    sections: [
      {
        heading: "1. Acceptance",
        paras: [
          "By downloading or using MedRecord, you agree to these terms. If you do not agree, please do not use the app.",
        ],
      },
      {
        heading: "2. The app and your data",
        paras: [
          "MedRecord stores all data locally on your device and provides no cloud service. You are solely responsible for the patient information you enter, for obtaining any consent required to record consultations, and for backing up or exporting records you wish to retain. We have no access to your data and cannot recover it for you.",
        ],
      },
      {
        heading: "3. Acceptable use",
        paras: [
          "Use MedRecord lawfully and in accordance with the professional and privacy regulations that apply to you. Do not use the app to violate the rights of your patients or any third party.",
        ],
      },
      {
        heading: "4. Not medical advice",
        paras: [
          "MedRecord is a documentation tool. It does not provide medical advice, diagnosis, or treatment recommendations, and any AI-assisted note structuring is a drafting aid that you, the clinician, must review and verify.",
        ],
      },
      {
        heading: "5. Intellectual property",
        paras: [
          "The MedRecord app, its design, and its name are owned by us. Your patient data is, and remains, entirely yours.",
        ],
      },
      {
        heading: "6. Limitation of liability",
        paras: [
          "MedRecord is provided “as is.” To the maximum extent permitted by law, we are not liable for any loss of data, loss of records, or damages arising from your use of the app. Because data is stored only on your device, safeguarding and backing it up is your responsibility.",
        ],
      },
      {
        heading: "7. Changes",
        paras: [
          "We may update these terms; the current version will always be posted on this page with its effective date.",
        ],
      },
      {
        heading: "8. Governing law",
        paras: [
          "These terms are governed by the laws of Mexico, without regard to conflict-of-law principles.",
        ],
      },
    ],
  },
};
