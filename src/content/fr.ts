import type { Dictionary } from "@/i18n/types";
import { CONTACT_EMAIL, LAST_UPDATED_FR } from "@/lib/site";

export const fr: Dictionary = {
  meta: {
    title: "MedRecord — Dossiers cliniques privés, sur votre appareil",
    description:
      "MedRecord gère les dossiers patients, les enregistrements et les transcriptions dans le stockage privé de l’app. Les nouveaux audios sont chiffrés lors de leur sauvegarde. Transcription sur l’appareil, sans compte MedRecord ni serveur de dossiers.",
    ogAlt: "MedRecord — dossiers cliniques privés, sur l’appareil.",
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
      "Gérez les dossiers patients, les enregistrements de consultation et les transcriptions dans le stockage privé de votre appareil. Les nouveaux audios sont chiffrés lors de leur sauvegarde et la transcription utilise le moteur de l’appareil.",
    ctaPrimary: "Télécharger sur l'App Store",
    ctaSecondary: "Comment fonctionne la confidentialité",
    availability: "iOS 18 / iPadOS 18 ou version ultérieure. Les fonctions d’IA facultatives nécessitent un appareil compatible.",
  },
  trust: {
    items: [
      { label: "Chiffrement audio", value: "AES-256-GCM" },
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
        body: "Antécédents médicaux, données démographiques et coordonnées dans le stockage privé de l’app, avec accès par biométrie ou code de l’appareil.",
      },
      {
        icon: "Mic",
        title: "Enregistrement des consultations",
        body: "Enregistrez la consultation en restant attentif au patient. Les nouveaux enregistrements utilisent AES-256-GCM lors de leur sauvegarde.",
      },
      {
        icon: "AudioLines",
        title: "Transcription sur l'appareil",
        body: "La parole est transcrite localement avec le moteur de reconnaissance sur l'appareil d'Apple. Les enregistrements ne sont jamais envoyés à un service de transcription.",
      },
      {
        icon: "FileText",
        title: "Notes SOAP structurées",
        body: "Créez un brouillon de note SOAP sur l’appareil avec les fonctions Apple Intelligence compatibles lorsqu’elles sont disponibles, puis relisez-le avant utilisation.",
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
        body: "Utilisez la reconnaissance vocale de l’appareil pour transcrire l’audio sauvegardé, puis examinez les outils de rédaction disponibles.",
      },
      {
        title: "Relisez et exportez",
        body: "Relisez le dossier, exportez un PDF lisible et choisissez avec qui le partager.",
      },
    ],
  },
  privacyBlock: {
    eyebrow: "Confidentialité par l'architecture",
    title: "Dossiers locaux. Vous choisissez comment les partager.",
    body: "MedRecord traite les dossiers dans le stockage privé de l’app. Les nouveaux audios sont chiffrés avec AES-256-GCM lors de leur sauvegarde. Aucun compte MedRecord ni serveur de téléversement de dossiers n’est utilisé. Les sauvegardes système, l’export PDF et la synchronisation du calendrier dépendent de vos choix et réglages.",
    points: [
      "Les nouveaux enregistrements utilisent AES-256-GCM lors de leur sauvegarde ; les dossiers utilisent le stockage privé de l’app.",
      "La transcription nécessite la reconnaissance sur l’appareil et ne bascule pas vers un moteur distant.",
      "L’app n’intègre aucun SDK publicitaire ou d’analyse.",
      "L’export PDF et les comptes de calendrier peuvent partager des informations avec les destinations que vous choisissez.",
    ],
    cardLabel: "Compte MedRecord",
    cardValue: "Aucun",
    cardNote: "L’accès utilise l’authentification de l’appareil.",
  },
  finalCta: {
    title: "Gardez le dossier. Gardez la confiance.",
    body: "MedRecord vous offre un flux de consultation plus rapide sans demander à vos patients de faire confiance à un serveur qu'ils ne voient pas.",
    button: "Télécharger sur l'App Store",
    note: "iOS 18+ / iPadOS 18+ · Français, English, Español et plus. La disponibilité de l’IA varie.",
  },
  footer: {
    tagline: "Dossiers cliniques privés, sur l’appareil, pour le cabinet moderne.",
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
    updatedDate: "11 novembre 2026",
    lede: "Cette politique explique comment l’app MedRecord traite les informations cliniques enregistrées sur votre appareil et quels choix permettent de les partager ailleurs.",
    sections: [
      {
        heading: "La version courte",
        paras: [
          "MedRecord traite les dossiers patients, les enregistrements de consultation et les transcriptions dans le stockage privé de l’app. Nous n’exploitons ni serveur de dossiers médicaux ni système de comptes MedRecord, et n’utilisons aucun SDK publicitaire ou d’analyse collectant vos données cliniques."
        ]
      },
      {
        heading: "Données que nous collectons",
        paras: [
          "L’app ne téléverse pas de dossiers, d’enregistrements ou de transcriptions vers le développeur ou un fournisseur d’IA. Le partage choisi par l’utilisateur, la synchronisation du calendrier et les sauvegardes système sont décrits séparément ci-dessous."
        ]
      },
      {
        heading: "Données stockées sur votre appareil",
        paras: [
          "Le stockage privé de l’app peut contenir :"
        ],
        bullets: [
          "Dossiers patients — noms, données démographiques, antécédents médicaux, coordonnées et photos de profil facultatives.",
          "Enregistrements audio des consultations.",
          "Transcriptions et notes cliniques qui en découlent.",
          "Rendez-vous que vous planifiez via l'application."
        ]
      },
      {
        heading: "Comment vos données sont protégées",
        paras: [
          "Les champs des dossiers sont enregistrés dans le stockage privé de l’app. Les nouveaux enregistrements audio sont également chiffrés avec AES-256-GCM au moyen d’Apple CryptoKit lors de leur sauvegarde. La clé audio est conservée dans le Trousseau et reste liée à cet appareil.",
          "L’accès à l’app utilise la biométrie disponible ou le code de l’appareil. L’app masque également son contenu lorsqu’elle est inactive et permet le verrouillage automatique."
        ]
      },
      {
        heading: "Microphone et reconnaissance vocale",
        paras: [
          "Le microphone sert à enregistrer les consultations et la reconnaissance vocale à les transcrire. La reconnaissance doit s’exécuter sur l’appareil. Si elle est indisponible, l’app indique que la transcription est indisponible au lieu d’envoyer l’audio à un service distant.",
          "Les fonctions de texte facultatives d’Apple Intelligence utilisent Foundation Models sur l’appareil lorsqu’elles sont prises en charge. Leur disponibilité dépend de l’appareil, du système, de la langue et des modèles installés."
        ]
      },
      {
        heading: "Autres autorisations",
        paras: [
          "Les autorisations servent à la fonction que vous choisissez :"
        ],
        bullets: [
          "Calendrier : pour créer et gérer des rendez-vous dans le calendrier système. Le compte choisi peut synchroniser les événements selon ses réglages.",
          "Photos : pour joindre au dossier une photo que vous choisissez.",
          "Authentification de l’appareil : pour déverrouiller l’app avec la biométrie disponible ou le code de l’appareil."
        ]
      },
      {
        heading: "Tiers",
        paras: [
          "L’app MedRecord n’intègre aucun SDK publicitaire, d’analyse ou de collecte de données tiers. Les services système et les destinations de partage que vous choisissez ont leurs propres réglages et pratiques de confidentialité."
        ]
      },
      {
        heading: "Partage et synchronisation du calendrier",
        paras: [
          "Lorsque vous choisissez d’exporter un PDF, la feuille de partage système transmet le fichier sélectionné au destinataire ou au service que vous choisissez. Le compte de calendrier choisi peut synchroniser les événements. Ces actions peuvent transmettre des informations hors de l’appareil ; elles ne donnent pas au développeur de MedRecord une copie du dossier."
        ]
      },
      {
        heading: "Sauvegardes système et changement d’appareil",
        paras: [
          "Selon vos réglages iOS, les sauvegardes système peuvent inclure des données locales de l’app. MedRecord marque les enregistrements pour les exclure des sauvegardes et garde leur clé audio liée à cet appareil. Un export PDF est un document lisible, pas une sauvegarde complète permettant de restaurer la base de données ou les enregistrements audio."
        ]
      },
      {
        heading: "Suivi",
        paras: [
          "L’app MedRecord ne vous suit pas entre les apps ou les sites web et n’utilise pas l’identifiant publicitaire. Elle ne crée pas de profil clinique sur un serveur et ne téléverse pas vos dossiers vers le développeur."
        ]
      },
      {
        heading: "Confidentialité des enfants",
        paras: [
          "MedRecord est un outil professionnel destiné aux professionnels de santé et n'est pas destiné aux enfants. Comme nous ne collectons aucune donnée, aucune n'est collectée de qui que ce soit."
        ]
      },
      {
        heading: "Votre responsabilité de clinicien",
        paras: [
          "Utilisez un code d’accès, maintenez le système à jour, obtenez les consentements nécessaires à l’enregistrement et choisissez soigneusement les destinataires des exports et les comptes de calendrier. Vous restez responsable du traitement des données patients conformément aux exigences de votre pratique."
        ]
      },
      {
        heading: "Vos droits et la suppression des données",
        paras: [
          "Dans MedRecord 1.2, vous pouvez supprimer les dossiers sauvegardés et leurs enregistrements sauvegardés associés dans l’app. Si un fichier audio ne peut pas être supprimé, l’app signale le nettoyage en attente et permet de le réessayer. Le développeur ne peut pas effacer les copies que vous avez partagées ailleurs.",
          "Supprimer l’app et ses données supprime son conteneur local. Les documents exportés, les événements du calendrier système et les sauvegardes doivent être gérés séparément dans leurs destinations ou réglages respectifs."
        ]
      },
      {
        heading: "Modifications de cette politique",
        paras: [
          "Si nous mettons à jour cette politique, nous réviserons la date en haut de cette page et publierons la nouvelle version ici avant son entrée en vigueur."
        ]
      },
      {
        heading: "Contact",
        paras: [
          `Pour toute question de confidentialité, écrivez à ${CONTACT_EMAIL}.`
        ]
      }
    ],
    contactEmail: CONTACT_EMAIL
  },
  supportPage: {
    badge: "Nous itérons vite et nous écoutons",
    title: "Assistance",
    lede: "Une vraie personne lit chaque message. Dites-nous ce qui ne va pas, ce qui manque ou ce que vous aimeriez voir.",
    contactHeading: "Nous contacter",
    contactBody: "Indiquez par e-mail le modèle de votre appareil, la version du système et le problème rencontré, sans inclure d’informations permettant d’identifier un patient.",
    contactEmail: CONTACT_EMAIL,
    responseNote: "Assistance par e-mail.",
    faqHeading: "Questions fréquentes",
    faqs: [
      {
        q: "Où sont stockées les données de mes patients ?",
        a: "Dans le stockage privé de l’app sur votre appareil. Les nouveaux enregistrements audio sont chiffrés avec AES-256-GCM lors de leur sauvegarde. MedRecord ne téléverse pas vos dossiers vers un serveur du développeur. Les sauvegardes système et les exports ou synchronisations de calendrier que vous choisissez sont distincts."
      },
      {
        q: "La transcription envoie-t-elle mes enregistrements dans le cloud ?",
        a: "Aucun service de reconnaissance distant ne prend le relais. La transcription nécessite un moteur disponible sur l’appareil ; l’app indique lorsqu’il est indisponible. Les fonctions de texte facultatives d’Apple Intelligence s’exécutent également sur l’appareil lorsqu’elles sont prises en charge."
      },
      {
        q: "Qu'arrive-t-il à mes données si je supprime l'application ?",
        a: "Supprimer l’app et ses données supprime son conteneur local. Les fichiers exportés, les événements copiés dans le calendrier système et les sauvegardes sont gérés séparément. Exportez d’abord les dossiers lisibles que vous souhaitez conserver."
      },
      {
        q: "Puis-je transférer mes dossiers vers un nouvel iPhone ?",
        a: "Un export PDF permet de transporter un dossier lisible vers un autre appareil. Il ne constitue pas une sauvegarde complète importable de la base de données ou de l’audio. L’app ne fournit pas sa propre synchronisation cloud ; les sauvegardes système peuvent inclure certaines données, tandis que les enregistrements sont marqués pour exclusion et leur clé reste liée à l’appareil."
      },
      {
        q: "Pourquoi l'application a-t-elle besoin du microphone et de la reconnaissance vocale ?",
        a: "Le microphone enregistre les consultations. La reconnaissance vocale transcrit l’audio sur l’appareil, avec autorisation et un moteur local disponible. Ces autorisations servent à ces fonctions."
      },
      {
        q: "MedRecord convient-il à un usage clinique réglementé ?",
        a: "MedRecord est un outil de documentation. Vous restez responsable du consentement, de la gestion des dossiers et des exigences professionnelles et de confidentialité de votre pratique. Relisez et vérifiez tout texte assisté par IA avant de l’intégrer dans un dossier clinique."
      }
    ],
    requirementsHeading: "Configuration requise",
    requirements: [
      "iPhone sous iOS 18 ou version ultérieure, ou iPad sous iPadOS 18 ou version ultérieure.",
      "Un code d’appareil et, facultativement, une biométrie configurée pour authentifier l’accès à l’app.",
      "Une autorisation de microphone et un moteur de reconnaissance vocale disponible sur l’appareil pour la transcription.",
      "Un appareil compatible, un système et une langue pris en charge, ainsi que des modèles Apple Intelligence disponibles pour les fonctions de texte facultatives."
    ]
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
