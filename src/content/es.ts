import type { Dictionary } from "@/i18n/types";
import { CONTACT_EMAIL, LAST_UPDATED_ES } from "@/lib/site";

export const es: Dictionary = {
  meta: {
    title: "MedRecord — Expedientes clínicos privados, en tu dispositivo",
    description:
      "MedRecord gestiona expedientes, audio de consultas y transcripciones en el almacenamiento privado de la app. El audio nuevo se cifra al guardarse. Transcripción en el dispositivo, sin cuenta de MedRecord ni servidor de expedientes.",
    ogAlt: "MedRecord — expedientes clínicos privados, en el dispositivo.",
  },
  nav: {
    features: "Funciones",
    privacy: "Privacidad",
    support: "Soporte",
    terms: "Términos",
    themeLabel: "Cambiar tema",
    langLabel: "Idioma",
  },
  hero: {
    recordStamp: "EXP. Nº 001 · CONFIDENCIAL",
    eyebrow: "La carta clínica, reimaginada",
    titleLead: "Cada consulta,",
    titleAccent: "en el expediente",
    titleTail: "y en tu dispositivo.",
    subtitle:
      "Gestiona expedientes, grabaciones de consultas y transcripciones en el almacenamiento privado de tu dispositivo. El audio nuevo se cifra al guardarse y la transcripción utiliza el reconocedor del dispositivo.",
    ctaPrimary: "Descargar en el App Store",
    ctaSecondary: "Cómo funciona la privacidad",
    availability: "iOS 18 / iPadOS 18 o posterior. Las funciones opcionales de IA requieren un dispositivo compatible.",
  },
  trust: {
    items: [
      { label: "Cifrado del audio", value: "AES-256-GCM" },
      { label: "Transcripción", value: "En dispositivo" },
      { label: "Nuestros servidores", value: "Ninguno" },
      { label: "Rastreo", value: "Cero" },
    ],
  },
  features: {
    eyebrow: "Qué hace",
    title: "Un expediente completo, escrito como piensa un clínico.",
    intro:
      "Diseñado para el ritmo de una consulta real: graba mientras escuchas, estructura después, recupera en segundos.",
    items: [
      {
        icon: "FolderLock",
        title: "Expedientes de pacientes",
        body: "Historia clínica, datos personales y contactos en el almacenamiento privado de la app, con acceso mediante biometría o el código del dispositivo.",
      },
      {
        icon: "Mic",
        title: "Grabación de consultas",
        body: "Graba la consulta mientras te concentras en el paciente. Las nuevas grabaciones utilizan AES-256-GCM al guardarse.",
      },
      {
        icon: "AudioLines",
        title: "Transcripción en el dispositivo",
        body: "La voz se transcribe localmente con el reconocedor on-device de Apple. Las grabaciones nunca se envían a un servicio de transcripción.",
      },
      {
        icon: "FileText",
        title: "Notas SOAP estructuradas",
        body: "Crea un borrador de nota SOAP en el dispositivo con las funciones compatibles de Apple Intelligence cuando estén disponibles y revísalo antes de usarlo.",
      },
      {
        icon: "CalendarDays",
        title: "Citas",
        body: "Agenda y revisa consultas con el calendario nativo de iOS, con recordatorios que respetan tu día.",
      },
      {
        icon: "FileDown",
        title: "Exportación a PDF",
        body: "Genera un expediente limpio y listo para imprimir con un toque: tuyo para guardar, compartir o archivar.",
      },
    ],
  },
  how: {
    eyebrow: "El flujo",
    title: "Tres pasos, del inicio al expediente.",
    steps: [
      {
        title: "Graba la consulta",
        body: "Abre al paciente, presiona grabar y quédate con él. El cronómetro corre en una lectura clara y serena, sin distracciones.",
      },
      {
        title: "Transcribe y estructura",
        body: "Utiliza el reconocimiento de voz del dispositivo para transcribir el audio guardado y revisa después las herramientas de redacción disponibles.",
      },
      {
        title: "Revisa y exporta",
        body: "Revisa el expediente, exporta un PDF legible y elige con quién compartirlo.",
      },
    ],
  },
  privacyBlock: {
    eyebrow: "Privacidad por arquitectura",
    title: "Expedientes locales. Tú eliges cómo compartirlos.",
    body: "MedRecord procesa los expedientes en el almacenamiento privado de la app. El audio nuevo se cifra con AES-256-GCM al guardarse. No hay cuenta de MedRecord ni servidor para subir expedientes. Las copias del sistema, la exportación a PDF y la sincronización del calendario dependen de tus decisiones y ajustes.",
    points: [
      "Las nuevas grabaciones utilizan AES-256-GCM al guardarse; los expedientes utilizan el almacenamiento privado de la app.",
      "La transcripción exige reconocimiento en el dispositivo y no recurre a un reconocedor remoto.",
      "La app no incluye SDK de publicidad ni analítica.",
      "La exportación a PDF y las cuentas de calendario pueden compartir información con los destinos que elijas.",
    ],
    cardLabel: "Cuentas de MedRecord",
    cardValue: "Ninguna",
    cardNote: "El acceso utiliza la autenticación del dispositivo.",
  },
  finalCta: {
    title: "Conserva el expediente. Conserva la confianza.",
    body: "MedRecord te da un flujo de consulta más rápido sin pedirle a tus pacientes que confíen en un servidor que no pueden ver.",
    button: "Descargar en el App Store",
    note: "iOS 18+ / iPadOS 18+ · Español, English, Français y más. La disponibilidad de IA varía.",
  },
  footer: {
    tagline: "Expedientes clínicos privados, en el dispositivo, para la práctica moderna.",
    productHeading: "Producto",
    legalHeading: "Legal",
    links: {
      features: "Funciones",
      privacy: "Política de Privacidad",
      support: "Soporte",
      terms: "Términos del Servicio",
    },
    rights: "Todos los derechos reservados.",
    builtIn: "Diseñado y construido para clínicos.",
  },
  privacyPage: {
    badge: "Confidencial por diseño",
    title: "Política de Privacidad",
    updatedLabel: "Última actualización",
    updatedDate: "11 de noviembre de 2026",
    lede: "Esta política explica cómo la app MedRecord maneja la información clínica guardada en tu dispositivo y qué decisiones pueden compartirla con otros destinos.",
    sections: [
      {
        heading: "La versión corta",
        paras: [
          "MedRecord procesa expedientes, audio de consultas y transcripciones en el almacenamiento privado de la app. No operamos un servidor de expedientes ni un sistema de cuentas de MedRecord, y no usamos SDK de publicidad o analítica que recopilen tus datos clínicos."
        ]
      },
      {
        heading: "Datos que recopilamos",
        paras: [
          "La app no sube expedientes, grabaciones ni transcripciones al desarrollador ni a un proveedor de IA. El uso compartido que elijas, la sincronización del calendario y las copias de seguridad del sistema se describen por separado a continuación."
        ]
      },
      {
        heading: "Datos almacenados en tu dispositivo",
        paras: [
          "El almacenamiento privado de la app puede contener:"
        ],
        bullets: [
          "Expedientes de pacientes: nombres, datos demográficos, historia clínica, contactos y fotos de perfil opcionales.",
          "Grabaciones de audio de las consultas.",
          "Transcripciones y las notas clínicas derivadas de ellas.",
          "Citas que agendas a través de la app."
        ]
      },
      {
        heading: "Cómo se protegen tus datos",
        paras: [
          "Los campos de los expedientes se guardan en el almacenamiento privado de la app. Las nuevas grabaciones de audio se cifran además con AES-256-GCM mediante Apple CryptoKit al guardarse. La clave de audio se conserva en el Llavero y queda vinculada a este dispositivo.",
          "El acceso a la app utiliza la biometría disponible o el código del dispositivo. La app también oculta su contenido cuando está inactiva y permite el bloqueo automático."
        ]
      },
      {
        heading: "Micrófono y reconocimiento de voz",
        paras: [
          "El micrófono se utiliza para grabar consultas y el reconocimiento de voz para transcribirlas. Se exige que el reconocimiento se ejecute en el dispositivo. Si no está disponible, la app informa que no puede transcribir en lugar de enviar el audio a un reconocedor remoto.",
          "Las funciones opcionales de texto de Apple Intelligence utilizan Foundation Models en el dispositivo cuando son compatibles. Su disponibilidad depende del dispositivo, sistema operativo, idioma y modelos instalados."
        ]
      },
      {
        heading: "Otros permisos",
        paras: [
          "Los permisos se utilizan para la función que elijas:"
        ],
        bullets: [
          "Calendario: para crear y gestionar citas en el calendario del sistema. La cuenta elegida puede sincronizar los eventos según sus ajustes.",
          "Fotos: para adjuntar al expediente una foto que elijas.",
          "Autenticación del dispositivo: para desbloquear la app con la biometría disponible o el código del dispositivo."
        ]
      },
      {
        heading: "Terceros",
        paras: [
          "La app MedRecord no incluye SDK de publicidad, analítica ni recopilación de datos de terceros. Los servicios del sistema y los destinos que elijas para compartir tienen sus propios ajustes y prácticas de privacidad."
        ]
      },
      {
        heading: "Exportación y sincronización del calendario",
        paras: [
          "Cuando eliges exportar un PDF, la hoja del sistema entrega el archivo seleccionado al destinatario o servicio que elijas. La cuenta de calendario seleccionada puede sincronizar los eventos. Estas acciones pueden enviar información fuera del dispositivo; no proporcionan al desarrollador de MedRecord una copia del expediente."
        ]
      },
      {
        heading: "Copias de seguridad y cambio de dispositivo",
        paras: [
          "Según los ajustes de iOS, las copias de seguridad del sistema pueden incluir datos locales de la app. MedRecord marca las grabaciones para excluirlas de las copias y mantiene la clave de audio vinculada a este dispositivo. La exportación a PDF es un documento legible, no una copia restaurable completa de la base de datos ni de las grabaciones."
        ]
      },
      {
        heading: "Rastreo",
        paras: [
          "La app MedRecord no te rastrea entre apps o sitios web ni utiliza el identificador de publicidad. No crea un perfil clínico en un servidor ni sube tus expedientes al desarrollador."
        ]
      },
      {
        heading: "Privacidad de menores",
        paras: [
          "MedRecord es una herramienta profesional dirigida a profesionales de la salud y no está dirigida a menores. Como nosotros no recopilamos datos, no se recopilan datos de nadie."
        ]
      },
      {
        heading: "Tu responsabilidad como clínico",
        paras: [
          "Usa un código de acceso, mantén el sistema operativo actualizado, obtén el consentimiento necesario para grabar y elige con cuidado los destinatarios de exportación y las cuentas de calendario. Sigues siendo responsable del manejo de los datos de pacientes conforme a los requisitos de tu práctica."
        ]
      },
      {
        heading: "Tus derechos y la eliminación de datos",
        paras: [
          "En MedRecord 1.2, puedes eliminar los expedientes guardados y sus grabaciones guardadas asociadas desde la app. Si no se puede quitar un archivo de audio, la app informa de la limpieza pendiente y permite reintentarla. El desarrollador no puede borrar las copias que hayas compartido con otros destinos.",
          "Eliminar la app junto con sus datos elimina su contenedor local. Los documentos exportados, los eventos del calendario del sistema y las copias de seguridad deben gestionarse por separado en sus respectivos destinos o ajustes."
        ]
      },
      {
        heading: "Cambios en esta política",
        paras: [
          "Si actualizamos esta política, revisaremos la fecha en la parte superior de esta página y publicaremos la nueva versión aquí antes de que entre en vigor."
        ]
      },
      {
        heading: "Contacto",
        paras: [
          `Para consultas de privacidad, escribe a ${CONTACT_EMAIL}.`
        ]
      }
    ],
    contactEmail: CONTACT_EMAIL
  },
  supportPage: {
    badge: "Iteramos rápido y escuchamos",
    title: "Soporte",
    lede: "Una persona real lee cada mensaje. Cuéntanos qué falla, qué falta o qué te encantaría ver.",
    contactHeading: "Contáctanos",
    contactBody: "Escríbenos con el modelo de tu dispositivo, la versión del sistema y una descripción del problema, sin incluir información que identifique a pacientes.",
    contactEmail: CONTACT_EMAIL,
    responseNote: "Soporte por correo electrónico.",
    faqHeading: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Dónde se almacenan los datos de mis pacientes?",
        a: "En el almacenamiento privado de la app en tu dispositivo. Las nuevas grabaciones de audio se cifran con AES-256-GCM al guardarse. MedRecord no sube tus expedientes a un servidor del desarrollador. Las copias del sistema y la exportación o sincronización de calendario que elijas se gestionan por separado."
      },
      {
        q: "¿La transcripción envía mis grabaciones a la nube?",
        a: "No se utiliza un reconocedor remoto como alternativa. La transcripción exige un reconocedor disponible en el dispositivo; la app informa cuando no está disponible. Las funciones opcionales de texto de Apple Intelligence también se ejecutan localmente cuando son compatibles."
      },
      {
        q: "¿Qué pasa con mis datos si elimino la app?",
        a: "Eliminar la app junto con sus datos elimina su contenedor local. Los archivos exportados, los eventos copiados al calendario del sistema y las copias de seguridad se gestionan por separado. Exporta antes los expedientes legibles que desees conservar."
      },
      {
        q: "¿Puedo pasar mis expedientes a un iPhone nuevo?",
        a: "La exportación a PDF permite llevar un expediente legible a otro dispositivo. No es una copia completa importable de la base de datos ni del audio. La app no ofrece sincronización propia en la nube; las copias del sistema pueden incluir algunos datos, mientras que las grabaciones se marcan para excluirlas y su clave permanece vinculada al dispositivo."
      },
      {
        q: "¿Por qué la app necesita el micrófono y el reconocimiento de voz?",
        a: "El micrófono graba consultas. El reconocimiento de voz transcribe el audio en el dispositivo, con permiso y un reconocedor local disponible. Estos permisos se utilizan para esas funciones."
      },
      {
        q: "¿MedRecord es apto para uso clínico regulado?",
        a: "MedRecord es una herramienta de documentación. Sigues siendo responsable del consentimiento, del manejo de expedientes y de los requisitos profesionales y de privacidad de tu práctica. Revisa y verifica cualquier texto asistido por IA antes de incorporarlo a un expediente clínico."
      }
    ],
    requirementsHeading: "Requisitos",
    requirements: [
      "iPhone con iOS 18 o posterior, o iPad con iPadOS 18 o posterior.",
      "Un código del dispositivo y, de forma opcional, biometría configurada para autenticar el acceso a la app.",
      "Permiso de micrófono y un reconocedor de voz disponible en el dispositivo para la transcripción.",
      "Un dispositivo compatible, sistema e idioma admitidos y modelos de Apple Intelligence disponibles para las funciones opcionales de texto con IA."
    ]
  },
  termsPage: {
    badge: "Lenguaje claro",
    title: "Términos del Servicio",
    updatedLabel: "Última actualización",
    updatedDate: LAST_UPDATED_ES,
    lede: "Estos términos rigen tu uso de la app MedRecord. Los mantuvimos cortos y honestos.",
    sections: [
      {
        heading: "1. Aceptación",
        paras: [
          "Al descargar o usar MedRecord, aceptas estos términos. Si no estás de acuerdo, por favor no uses la app.",
        ],
      },
      {
        heading: "2. La app y tus datos",
        paras: [
          "MedRecord almacena todos los datos localmente en tu dispositivo y no ofrece ningún servicio en la nube. Eres el único responsable de la información de pacientes que ingresas, de obtener el consentimiento necesario para grabar consultas y de respaldar o exportar los expedientes que desees conservar. No tenemos acceso a tus datos y no podemos recuperarlos por ti.",
        ],
      },
      {
        heading: "3. Uso aceptable",
        paras: [
          "Usa MedRecord de forma lícita y conforme a la normativa profesional y de privacidad que te aplique. No uses la app para vulnerar los derechos de tus pacientes ni de terceros.",
        ],
      },
      {
        heading: "4. No es asesoría médica",
        paras: [
          "MedRecord es una herramienta de documentación. No proporciona asesoría médica, diagnóstico ni recomendaciones de tratamiento, y toda estructuración de notas asistida por IA es una ayuda de redacción que tú, el clínico, debes revisar y verificar.",
        ],
      },
      {
        heading: "5. Propiedad intelectual",
        paras: [
          "La app MedRecord, su diseño y su nombre nos pertenecen. Los datos de tus pacientes son, y siguen siendo, enteramente tuyos.",
        ],
      },
      {
        heading: "6. Limitación de responsabilidad",
        paras: [
          "MedRecord se ofrece “tal cual”. En la máxima medida permitida por la ley, no somos responsables de ninguna pérdida de datos, pérdida de expedientes o daños derivados de tu uso de la app. Como los datos se guardan solo en tu dispositivo, protegerlos y respaldarlos es tu responsabilidad.",
        ],
      },
      {
        heading: "7. Cambios",
        paras: [
          "Podemos actualizar estos términos; la versión vigente siempre estará publicada en esta página con su fecha de entrada en vigor.",
        ],
      },
      {
        heading: "8. Ley aplicable",
        paras: [
          "Estos términos se rigen por las leyes de México, sin atender a los principios de conflicto de leyes.",
        ],
      },
    ],
  },
};
