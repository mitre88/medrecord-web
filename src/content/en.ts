import type { Dictionary } from "@/i18n/types";
import { CONTACT_EMAIL, LAST_UPDATED } from "@/lib/site";

export const en: Dictionary = {
  meta: {
    title: "MedRecord — Private clinical records, kept on your device",
    description:
      "MedRecord manages patient records, consultation audio and transcriptions in private app storage. New audio is encrypted when saved. On-device transcription, without a MedRecord account or record-upload server.",
    ogAlt: "MedRecord — private, on-device clinical records.",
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
      "Manage patient records, consultation recordings and transcriptions in private storage on your device. New audio is encrypted when saved, and transcription uses the on-device recognizer.",
    ctaPrimary: "Download on the App Store",
    ctaSecondary: "How privacy works",
    availability: "iOS 18 / iPadOS 18 or later. Optional AI features require a compatible device.",
  },
  trust: {
    items: [
      { label: "Audio encryption", value: "AES-256-GCM" },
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
        body: "Medical history, demographics and contact details in the app’s private storage, with biometric or device-passcode access.",
      },
      {
        icon: "Mic",
        title: "Consultation recording",
        body: "Record the consultation while you focus on the patient. New audio recordings use AES-256-GCM when saved.",
      },
      {
        icon: "AudioLines",
        title: "On-device transcription",
        body: "Speech is transcribed locally using Apple's on-device recognizer. Recordings are never sent to a transcription service.",
      },
      {
        icon: "FileText",
        title: "Structured SOAP notes",
        body: "Create a draft SOAP note on the device using compatible Apple Intelligence features where available, then review it before use.",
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
        body: "Use on-device speech recognition to transcribe saved audio, then review the available drafting tools.",
      },
      {
        title: "Review and export",
        body: "Review the record, export a readable PDF and choose whom to share it with.",
      },
    ],
  },
  privacyBlock: {
    eyebrow: "Privacy by architecture",
    title: "Local clinical records. Sharing is your choice.",
    body: "MedRecord processes records in the app’s private storage. New audio is encrypted with AES-256-GCM when saved. There is no MedRecord account or record-upload backend. System backups, PDF export and calendar synchronization follow your choices and settings.",
    points: [
      "New audio recordings use AES-256-GCM when saved; medical records use the app’s private storage.",
      "Transcription requires on-device recognition and does not fall back to a remote recognizer.",
      "No advertising or analytics SDK in the app.",
      "PDF export and calendar accounts can share information with destinations you choose.",
    ],
    cardLabel: "MedRecord accounts",
    cardValue: "None",
    cardNote: "App access uses device authentication.",
  },
  finalCta: {
    title: "Keep the chart. Keep the trust.",
    body: "MedRecord gives you a faster consultation workflow without asking your patients to trust a server they can't see.",
    button: "Download on the App Store",
    note: "iOS 18+ / iPadOS 18+ · English, Español, Français and more. AI availability varies.",
  },
  footer: {
    tagline: "Private, on-device clinical records for the modern practice.",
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
    updatedDate: "November 11, 2026",
    lede: "This policy explains how the MedRecord app handles clinical information stored on your device and the choices that can share it elsewhere.",
    sections: [
      {
        heading: "The short version",
        paras: [
          "MedRecord processes patient records, consultation audio and transcriptions in the app’s private storage. We do not operate a medical-record server or a MedRecord account system, and we do not use advertising or analytics SDKs that collect your clinical data."
        ]
      },
      {
        heading: "Data we collect",
        paras: [
          "The app does not upload patient records, recordings or transcripts to the developer or an AI provider. User-selected sharing, calendar synchronization and system backups are described separately below."
        ]
      },
      {
        heading: "Data stored on your device",
        paras: [
          "The app’s private storage can contain:"
        ],
        bullets: [
          "Patient records — names, demographics, medical history, contact details, and optional profile photos.",
          "Consultation audio recordings.",
          "Transcriptions and the clinical notes derived from them.",
          "Appointments you schedule through the app."
        ]
      },
      {
        heading: "How your data is protected",
        paras: [
          "Medical-record fields are stored in the app’s private storage. New audio recordings are additionally encrypted with AES-256-GCM using Apple CryptoKit when saved. The audio key is kept in the device Keychain and is bound to this device.",
          "App access uses the available biometric method or the device passcode. The app also obscures its content when inactive and supports automatic locking."
        ]
      },
      {
        heading: "Microphone and speech recognition",
        paras: [
          "Microphone access is used to record consultations; speech-recognition access is used to transcribe them. Speech recognition is required to run on the device. If it is unavailable, the app reports that transcription is unavailable rather than sending audio to a remote recognizer.",
          "Optional Apple Intelligence text features use Apple’s on-device Foundation Models framework where supported. Availability depends on the device, operating system, language and installed models."
        ]
      },
      {
        heading: "Other permissions",
        paras: [
          "Permissions are used for the selected feature:"
        ],
        bullets: [
          "Calendar — to create and manage appointments in the system calendar. The selected calendar account may synchronize events according to its settings.",
          "Photos — to attach a photo you choose to a patient record.",
          "Device authentication — to unlock the app with the available biometric method or device passcode."
        ]
      },
      {
        heading: "Third parties",
        paras: [
          "The MedRecord app has no advertising, analytics or third-party data-collection SDK. System services and any destinations you choose for sharing have their own settings and privacy practices."
        ]
      },
      {
        heading: "Sharing and calendar synchronization",
        paras: [
          "When you explicitly export a PDF, the system share sheet passes the chosen file to the recipient or service you select. Calendar events may be synchronized by your chosen calendar account. These actions can send information off the device; they do not give the MedRecord developer a copy of the record."
        ]
      },
      {
        heading: "System backups and device changes",
        paras: [
          "Depending on your iOS settings, system backups may include local app data. MedRecord marks recordings for exclusion from backups and keeps the audio key bound to this device. A PDF export is a readable document, not a complete restorable backup of the database or audio recordings."
        ]
      },
      {
        heading: "Tracking",
        paras: [
          "The MedRecord app does not track you across apps or websites or use the advertising identifier. It does not create a server-side clinical profile or upload your records to the developer."
        ]
      },
      {
        heading: "Children's privacy",
        paras: [
          "MedRecord is a professional tool intended for healthcare practitioners and is not directed to children. Because no data is collected by us, none is collected from anyone."
        ]
      },
      {
        heading: "Your responsibility as a clinician",
        paras: [
          "Use a device passcode, keep the operating system updated, obtain any necessary consent for recording, and choose export recipients and calendar accounts carefully. You remain responsible for handling patient information according to the requirements of your practice."
        ]
      },
      {
        heading: "Your rights and data deletion",
        paras: [
          "In MedRecord 1.2, you can delete saved records and their associated saved recordings from the app. If a recording file cannot be removed, the app reports pending cleanup and provides a retry. The developer cannot delete copies that you have shared with other destinations.",
          "Deleting the app and its data removes its local app container. Exported documents, system-calendar events and system backups must be managed separately in their respective destinations or settings."
        ]
      },
      {
        heading: "Changes to this policy",
        paras: [
          "If we update this policy, we will revise the date at the top of this page and publish the new version here before it takes effect."
        ]
      },
      {
        heading: "Contact",
        paras: [
          `For privacy questions, write to ${CONTACT_EMAIL}.`
        ]
      }
    ],
    contactEmail: CONTACT_EMAIL
  },
  supportPage: {
    badge: "We ship fast and we listen",
    title: "Support",
    lede: "A real person reads every message. Tell us what's wrong, what's missing, or what you'd love to see.",
    contactHeading: "Get in touch",
    contactBody: "Email us with your device model, operating system version and a description of the issue, without including identifiable patient information.",
    contactEmail: CONTACT_EMAIL,
    responseNote: "Support by email.",
    faqHeading: "Frequently asked questions",
    faqs: [
      {
        q: "Where is my patient data stored?",
        a: "In the app’s private storage on your device. New audio recordings are encrypted with AES-256-GCM when saved. MedRecord does not upload your records to a developer-operated server. System backups and user-selected exports or calendar synchronization are separate."
      },
      {
        q: "Does transcription send my recordings to the cloud?",
        a: "No remote recognizer is used as a fallback. Speech transcription requires an available on-device recognizer; the app reports when it is unavailable. Optional Apple Intelligence text features also run on the device where supported."
      },
      {
        q: "What happens to my data if I delete the app?",
        a: "Deleting the app and its data removes its local app container. Previously exported files, events copied to the system calendar and system backups are managed separately. Export any readable records you want to retain before deleting the app."
      },
      {
        q: "Can I move my records to a new iPhone?",
        a: "A PDF export lets you carry a readable record to another device. It is not an importable full backup of the database or audio. The app does not provide its own cloud synchronization; system backups may include some app data, while recordings are marked for exclusion and their encryption key is device-bound."
      },
      {
        q: "Why does the app need the microphone and speech permissions?",
        a: "The microphone records consultations. Speech recognition transcribes audio on the device, with permission and an available local recognizer. These permissions are used for those features."
      },
      {
        q: "Is MedRecord suitable for regulated clinical use?",
        a: "MedRecord is a documentation tool. You remain responsible for consent, record handling and the professional and privacy requirements of your practice. Review and verify any AI-assisted text before using it in a clinical record."
      }
    ],
    requirementsHeading: "Requirements",
    requirements: [
      "iPhone with iOS 18 or later, or iPad with iPadOS 18 or later.",
      "A device passcode and, optionally, an enrolled biometric method for app authentication.",
      "Microphone permission and an available on-device speech recognizer for transcription.",
      "A compatible device, supported operating system and language, and available Apple Intelligence models for optional AI text features."
    ]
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
