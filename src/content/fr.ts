import type { Dictionary } from "@/i18n/types";
import { CONTACT_EMAIL, LAST_UPDATED_FR } from "@/lib/site";

export const fr: Dictionary = {
  meta: {
    title: "MedRecord — Dossiers cliniques privés, sur votre appareil",
    description:
      "MedRecord est une application de dossiers médicaux pour les soignants. Les dossiers, consultations et enregistrements restent chiffrés sur votre iPhone. La transcription se fait sur l'appareil. Pas de serveurs, pas de suivi, pas de compte.",
    ogAlt: "MedRecord — dossiers médicaux chiffrés, sur l'appareil, pour les cliniciens.",
  },
  nav: {
    features: "Fonctions",
    privacy: "Confidentialité",
    support: "Assistance",
    terms: "Conditions",
    themeLabel: "Changer le thème",
    langLabel: "Langue",
  },
  hero: {
    recordStamp: "DOSSIER Nº 001 · CONFIDENTIEL",
    eyebrow: "Le dossier clinique, repensé",
    titleLead: "Chaque consultation,",
    titleAccent: "au dossier",
    titleTail: "et sur votre appareil.",
    subtitle:
      "MedRecord garde les dossiers patients, les enregistrements de consultation et les transcriptions chiffrés sur votre iPhone. Rien n'est envoyé — car il n'y a aucun serveur où l'envoyer.",
    ctaPrimary: "Télécharger sur l'App Store",
    ctaSecondary: "Comment fonctionne la confidentialité",
    availability: "Nécessite un iPhone sous iOS 26 ou version ultérieure.",
  },
  trust: {
    items: [
      { label: "Chiffrement", value: "AES-256" },
      { label: "Transcription", value: "Sur l'appareil" },
      { label: "Nos serveurs", value: "Aucun" },
      { label: "Suivi", value: "Zéro" },
    ],
  },
  features: {
    eyebrow: "Ce qu'elle fait",
    title: "Un dossier complet, écrit comme pense un clinicien.",
    intro:
      "Conçue pour le rythme d'une vraie consultation : enregistrez en écoutant, structurez ensuite, retrouvez en quelques secondes.",
    items: [
      {
        icon: "FolderLock",
        title: "Dossiers patients",
        body: "Dossiers complets — données démographiques, antécédents, contacts — chiffrés au repos et déverrouillés uniquement avec Face ID.",
      },
      {
        icon: "Mic",
        title: "Enregistrement des consultations",
        body: "Capturez la visite en haute qualité tout en restant présent avec le patient. L'audio ne quitte jamais le téléphone.",
      },
      {
        icon: "AudioLines",
        title: "Transcription sur l'appareil",
        body: "La parole est transcrite localement avec le moteur de reconnaissance sur l'appareil d'Apple. Les enregistrements ne sont jamais envoyés à un service de transcription.",
      },
      {
        icon: "FileText",
        title: "Notes SOAP structurées",
        body: "Transformez une transcription en note structurée (Subjectif / Objectif / Analyse / Plan), générée sur l'appareil.",
      },
      {
        icon: "CalendarDays",
        title: "Rendez-vous",
        body: "Planifiez et consultez les visites via le calendrier natif d'iOS, avec des rappels qui respectent votre journée.",
      },
      {
        icon: "FileDown",
        title: "Export PDF",
        body: "Produisez un dossier net, prêt à imprimer, en un geste : à vous de le conserver, de le partager ou de l'archiver.",
      },
    ],
  },
  how: {
    eyebrow: "Le déroulé",
    title: "Trois étapes, du début au dossier.",
    steps: [
      {
        title: "Enregistrez la visite",
        body: "Ouvrez le patient, appuyez sur enregistrer et restez avec lui. Le minuteur s'affiche dans une lecture claire et apaisée, sans manipulation.",
      },
      {
        title: "Transcrivez et structurez",
        body: "À l'arrêt, l'audio est transcrit sur l'appareil et organisé en une note clinique de travail.",
      },
      {
        title: "Revoyez, signez, exportez",
        body: "Affinez la note, verrouillez le dossier et exportez un PDF : chaque octet vit toujours uniquement sur votre appareil.",
      },
    ],
  },
  privacyBlock: {
    eyebrow: "Confidentialité par l'architecture",
    title: "Les données de vos patients ne quittent jamais l'appareil. Il n'y a nulle part où elles puissent aller.",
    body: "Nous n'avons pas écrit une politique de confidentialité puis un produit. Nous avons construit un produit qui ne peut pas la trahir. Il n'existe aucun serveur MedRecord : pas de compte, pas de synchronisation cloud, pas d'analyses. Les dossiers, l'audio et les transcriptions sont chiffrés en AES-256 et stockés uniquement sur votre iPhone.",
    points: [
      "Tous les dossiers, audios et transcriptions chiffrés en AES-256-GCM au repos.",
      "La transcription vocale s'effectue entièrement sur l'appareil — l'audio n'est jamais envoyé à un tiers.",
      "Pas d'analyses, pas de traceurs, aucun SDK tiers collectant des données.",
      "Pas de compte ni de cloud : rien à pirater, à réquisitionner ou à vendre.",
    ],
    cardLabel: "Données quittant l'appareil",
    cardValue: "0 octet",
    cardNote: "Mesuré, pas promis.",
  },
  finalCta: {
    title: "Gardez le dossier. Gardez la confiance.",
    body: "MedRecord vous offre un flux de consultation plus rapide sans demander à vos patients de faire confiance à un serveur qu'ils ne voient pas.",
    button: "Télécharger sur l'App Store",
    note: "iPhone · iOS 26+ · Français, English, Español et plus.",
  },
  footer: {
    tagline: "Dossiers cliniques chiffrés, sur l'appareil, pour le cabinet moderne.",
    productHeading: "Produit",
    legalHeading: "Légal",
    links: {
      features: "Fonctions",
      privacy: "Politique de confidentialité",
      support: "Assistance",
      terms: "Conditions d'utilisation",
    },
    rights: "Tous droits réservés.",
    builtIn: "Conçu et développé pour les cliniciens.",
  },
  privacyPage: {
    badge: "Confidentiel par conception",
    title: "Politique de confidentialité",
    updatedLabel: "Dernière mise à jour",
    updatedDate: LAST_UPDATED_FR,
    lede: "MedRecord a été conçu autour d'une seule conviction : le dossier médical le plus privé est celui qui ne quitte jamais l'appareil du médecin. Cette politique décrit — avec précision et sans détour — ce que l'application fait et ne fait pas des données.",
    sections: [
      {
        heading: "La version courte",
        paras: [
          "Nous ne collectons aucune donnée personnelle. Nous n'avons ni serveurs, ni système de comptes, ni analyses. Tout ce que vous saisissez — dossiers patients, enregistrements audio et transcriptions — est chiffré et stocké uniquement sur votre iPhone. Ni nous ni personne d'autre ne pouvons le voir.",
        ],
      },
      {
        heading: "Données que nous collectons",
        paras: [
          "Aucune. MedRecord ne transmet vos données ni à nous ni à un tiers, car il n'existe aucun serveur MedRecord pour les recevoir. Nous ne détenons aucune copie de vos dossiers patients.",
        ],
      },
      {
        heading: "Données stockées sur votre appareil",
        paras: ["Les informations que vous créez restent sur l'appareil où vous les créez :"],
        bullets: [
          "Dossiers patients — noms, données démographiques, antécédents médicaux, coordonnées et photos de profil facultatives.",
          "Enregistrements audio des consultations.",
          "Transcriptions et notes cliniques qui en découlent.",
          "Rendez-vous que vous planifiez via l'application.",
        ],
      },
      {
        heading: "Comment vos données sont protégées",
        paras: [
          "Toutes les données sensibles sont chiffrées au repos en AES-256-GCM (Apple CryptoKit). La clé de chiffrement est générée au premier lancement, stockée dans le Trousseau (Keychain) de l'appareil, liée à ce seul appareil, et ne le quitte jamais sous une forme lisible.",
          "L'accès à l'application peut être protégé par Face ID, Touch ID ou Optic ID, et l'application se verrouille automatiquement après une période d'inactivité.",
        ],
      },
      {
        heading: "Microphone et reconnaissance vocale",
        paras: [
          "MedRecord demande l'accès au microphone uniquement pour enregistrer les consultations, et l'accès à la reconnaissance vocale uniquement pour les transcrire. La transcription est configurée pour s'exécuter sur l'appareil (la reconnaissance sur l'appareil est requise) ; l'audio enregistré n'est pas envoyé aux serveurs d'Apple ni à un autre tiers pour traitement. Si la reconnaissance sur l'appareil n'est pas disponible, la transcription n'est tout simplement pas réalisée, sans repli sur un service réseau.",
        ],
      },
      {
        heading: "Autres autorisations",
        paras: [
          "L'application peut également demander les autorisations suivantes, chacune utilisée uniquement dans le but indiqué et jamais pour transmettre des données hors de l'appareil :",
        ],
        bullets: [
          "Calendrier — pour créer et gérer des événements de rendez-vous dans le calendrier de votre appareil.",
          "Photothèque — pour joindre une photo de profil facultative à un dossier patient.",
          "Face ID / Touch ID — pour vous authentifier et déverrouiller l'application.",
        ],
      },
      {
        heading: "Tiers",
        paras: [
          "Il n'y en a aucun. MedRecord ne comporte aucune publicité, aucune analyse, aucun rapport de plantage, et aucun SDK tiers collectant des données. Rien n'est partagé, car rien n'est envoyé.",
        ],
      },
      {
        heading: "Suivi",
        paras: [
          "MedRecord ne vous suit pas à travers les applications ou les sites web, et n'utilise pas l'identifiant publicitaire de l'appareil. Il n'y a ni profilage ni données liées à votre identité sur un quelconque serveur.",
        ],
      },
      {
        heading: "Confidentialité des enfants",
        paras: [
          "MedRecord est un outil professionnel destiné aux professionnels de santé et n'est pas destiné aux enfants. Comme nous ne collectons aucune donnée, aucune n'est collectée de qui que ce soit.",
        ],
      },
      {
        heading: "Votre responsabilité de clinicien",
        paras: [
          "Comme les données patients vivent sur votre appareil, leur protection est partagée entre le chiffrement de l'application et votre propre hygiène numérique : utilisez un code d'accès et un verrouillage biométrique, gardez iOS à jour, et utilisez la fonction d'export de façon responsable lors du partage de dossiers. Vous restez le responsable du traitement des informations de vos patients selon la réglementation qui vous est applicable.",
        ],
      },
      {
        heading: "Vos droits et la suppression des données",
        paras: [
          "Comme nous ne recevons jamais vos données, nous n'avons rien à supprimer en votre nom. Vous pouvez supprimer n'importe quel dossier dans l'application, et la suppression de l'application efface toutes ses données locales. Pour toute question de confidentialité, contactez-nous à l'adresse ci-dessous.",
        ],
      },
      {
        heading: "Modifications de cette politique",
        paras: [
          "Si nous mettons à jour cette politique, nous réviserons la date en haut de cette page et publierons la nouvelle version ici avant son entrée en vigueur.",
        ],
      },
      {
        heading: "Contact",
        paras: [
          `Pour toute demande de confidentialité, écrivez à ${CONTACT_EMAIL}. Nous répondons aux demandes de confidentialité sous 48 heures.`,
        ],
      },
    ],
    contactEmail: CONTACT_EMAIL,
  },
  supportPage: {
    badge: "Nous itérons vite et nous écoutons",
    title: "Assistance",
    lede: "Une vraie personne lit chaque message. Dites-nous ce qui ne va pas, ce qui manque ou ce que vous aimeriez voir.",
    contactHeading: "Nous contacter",
    contactBody:
      "Écrivez-nous et nous répondrons sous 48 heures. Merci d'indiquer le modèle de votre appareil et la version d'iOS : cela nous aide à reproduire rapidement tout problème.",
    contactEmail: CONTACT_EMAIL,
    responseNote: "Délai de réponse habituel : moins de 48 heures.",
    faqHeading: "Questions fréquentes",
    faqs: [
      {
        q: "Où sont stockées les données de mes patients ?",
        a: "Uniquement sur votre iPhone, chiffrées en AES-256. MedRecord n'a aucun serveur et n'envoie jamais vos données : il n'existe donc aucune copie cloud nulle part.",
      },
      {
        q: "La transcription envoie-t-elle mes enregistrements dans le cloud ?",
        a: "Non. La parole est transcrite sur l'appareil avec le moteur de reconnaissance sur l'appareil d'Apple. L'audio ne quitte jamais votre téléphone.",
      },
      {
        q: "Qu'arrive-t-il à mes données si je supprime l'application ?",
        a: "Toutes les données locales sont supprimées avec l'application. Comme rien n'est stocké sur un serveur, supprimer l'application supprime tout. Exportez d'abord les dossiers que vous souhaitez conserver.",
      },
      {
        q: "Puis-je transférer mes dossiers vers un nouvel iPhone ?",
        a: "Utilisez l'export PDF pour transporter des dossiers individuels d'un appareil à l'autre. Comme il n'y a pas de synchronisation cloud, les dossiers ne se transfèrent pas automatiquement : c'est intentionnel, afin de garder les données sur un seul appareil de confiance.",
      },
      {
        q: "Pourquoi l'application a-t-elle besoin du microphone et de la reconnaissance vocale ?",
        a: "Le microphone sert à enregistrer les consultations et la reconnaissance vocale à les transcrire sur l'appareil. Les deux ne sont utilisés qu'à cette fin.",
      },
      {
        q: "MedRecord convient-il à un usage clinique réglementé ?",
        a: "MedRecord chiffre les données au repos et les conserve sur votre appareil. Vous restez le responsable du traitement et de la conformité à la réglementation applicable à votre pratique. Contactez-nous pour toute question de conformité précise.",
      },
    ],
    requirementsHeading: "Configuration requise",
    requirements: [
      "iPhone sous iOS 26 ou version ultérieure.",
      "Face ID, Touch ID ou un code d'accès pour le verrouillage de l'application.",
      "Microphone et reconnaissance vocale sur l'appareil pour la transcription.",
    ],
  },
  termsPage: {
    badge: "Langage clair",
    title: "Conditions d'utilisation",
    updatedLabel: "Dernière mise à jour",
    updatedDate: LAST_UPDATED_FR,
    lede: "Ces conditions régissent votre utilisation de l'application MedRecord. Nous les avons gardées courtes et honnêtes.",
    sections: [
      {
        heading: "1. Acceptation",
        paras: [
          "En téléchargeant ou en utilisant MedRecord, vous acceptez ces conditions. Si vous n'êtes pas d'accord, veuillez ne pas utiliser l'application.",
        ],
      },
      {
        heading: "2. L'application et vos données",
        paras: [
          "MedRecord stocke toutes les données localement sur votre appareil et ne fournit aucun service cloud. Vous êtes seul responsable des informations patients que vous saisissez, de l'obtention de tout consentement requis pour enregistrer les consultations, et de la sauvegarde ou de l'export des dossiers que vous souhaitez conserver. Nous n'avons aucun accès à vos données et ne pouvons pas les récupérer pour vous.",
        ],
      },
      {
        heading: "3. Usage acceptable",
        paras: [
          "Utilisez MedRecord de manière licite et conformément aux réglementations professionnelles et de confidentialité qui vous sont applicables. N'utilisez pas l'application pour violer les droits de vos patients ou de tiers.",
        ],
      },
      {
        heading: "4. Pas un avis médical",
        paras: [
          "MedRecord est un outil de documentation. Il ne fournit aucun avis médical, diagnostic ni recommandation de traitement, et toute structuration de notes assistée par IA est une aide à la rédaction que vous, le clinicien, devez relire et vérifier.",
        ],
      },
      {
        heading: "5. Propriété intellectuelle",
        paras: [
          "L'application MedRecord, son design et son nom nous appartiennent. Les données de vos patients sont, et restent, entièrement les vôtres.",
        ],
      },
      {
        heading: "6. Limitation de responsabilité",
        paras: [
          "MedRecord est fourni « en l'état ». Dans la mesure maximale permise par la loi, nous ne sommes pas responsables de toute perte de données, perte de dossiers ou dommages résultant de votre utilisation de l'application. Comme les données sont stockées uniquement sur votre appareil, leur protection et leur sauvegarde relèvent de votre responsabilité.",
        ],
      },
      {
        heading: "7. Modifications",
        paras: [
          "Nous pouvons mettre à jour ces conditions ; la version en vigueur sera toujours publiée sur cette page avec sa date d'effet.",
        ],
      },
      {
        heading: "8. Droit applicable",
        paras: [
          "Ces conditions sont régies par les lois du Mexique, sans égard aux principes de conflit de lois.",
        ],
      },
    ],
  },
};
