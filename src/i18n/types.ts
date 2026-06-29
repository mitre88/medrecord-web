export interface FeatureItem {
  icon: string; // lucide icon name
  title: string;
  body: string;
}

export interface StepItem {
  title: string;
  body: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface LegalSection {
  heading: string;
  paras?: string[];
  bullets?: string[];
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogAlt: string;
  };
  nav: {
    features: string;
    privacy: string;
    support: string;
    terms: string;
    themeLabel: string;
    langLabel: string;
  };
  hero: {
    recordStamp: string;
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    titleTail: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    availability: string;
  };
  trust: {
    items: { label: string; value: string }[];
  };
  features: {
    eyebrow: string;
    title: string;
    intro: string;
    items: FeatureItem[];
  };
  how: {
    eyebrow: string;
    title: string;
    steps: StepItem[];
  };
  privacyBlock: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    cardLabel: string;
    cardValue: string;
    cardNote: string;
  };
  finalCta: {
    title: string;
    body: string;
    button: string;
    note: string;
  };
  footer: {
    tagline: string;
    productHeading: string;
    legalHeading: string;
    links: { features: string; privacy: string; support: string; terms: string };
    rights: string;
    builtIn: string;
  };
  privacyPage: {
    badge: string;
    title: string;
    updatedLabel: string;
    updatedDate: string;
    lede: string;
    sections: LegalSection[];
    contactEmail: string;
  };
  supportPage: {
    badge: string;
    title: string;
    lede: string;
    contactHeading: string;
    contactBody: string;
    contactEmail: string;
    responseNote: string;
    faqHeading: string;
    faqs: FaqItem[];
    requirementsHeading: string;
    requirements: string[];
  };
  termsPage: {
    badge: string;
    title: string;
    updatedLabel: string;
    updatedDate: string;
    lede: string;
    sections: LegalSection[];
  };
}
