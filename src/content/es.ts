import type { Dictionary } from "@/i18n/types";
import { CONTACT_EMAIL, LAST_UPDATED_ES } from "@/lib/site";

export const es: Dictionary = {
  meta: {
    title: "MedRecord — Expedientes clínicos privados, en tu dispositivo",
    description:
      "MedRecord es una app de expedientes médicos para profesionales de la salud. Los expedientes, consultas y grabaciones permanecen cifrados en tu iPhone. La transcripción ocurre en el dispositivo. Sin servidores, sin rastreo, sin cuenta.",
    ogAlt: "MedRecord — expedientes médicos cifrados, en el dispositivo, para clínicos.",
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
      "MedRecord mantiene los expedientes, las grabaciones de consulta y las transcripciones cifrados en tu iPhone. Nada se sube — porque no hay servidores a dónde subirlo.",
    ctaPrimary: "Descargar en el App Store",
    ctaSecondary: "Cómo funciona la privacidad",
    availability: "Requiere un iPhone con iOS 26 o posterior.",
  },
  trust: {
    items: [
      { label: "Cifrado", value: "AES-256" },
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
        body: "Expedientes completos —datos personales, historia clínica, contactos— cifrados en reposo y accesibles solo con Face ID.",
      },
      {
        icon: "Mic",
        title: "Grabación de consultas",
        body: "Captura la consulta con alta calidad mientras te mantienes presente con el paciente. El audio nunca sale del teléfono.",
      },
      {
        icon: "AudioLines",
        title: "Transcripción en el dispositivo",
        body: "La voz se transcribe localmente con el reconocedor on-device de Apple. Las grabaciones nunca se envían a un servicio de transcripción.",
      },
      {
        icon: "FileText",
        title: "Notas SOAP estructuradas",
        body: "Convierte una transcripción en una nota estructurada (Subjetivo / Objetivo / Análisis / Plan), generada en el dispositivo.",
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
        body: "Al detener, el audio se transcribe en el dispositivo y se organiza en una nota clínica de trabajo.",
      },
      {
        title: "Revisa, firma, exporta",
        body: "Afina la nota, bloquea el expediente y exporta un PDF: cada byte sigue viviendo solo en tu dispositivo.",
      },
    ],
  },
  privacyBlock: {
    eyebrow: "Privacidad por arquitectura",
    title: "Los datos de tus pacientes nunca salen del dispositivo. No hay a dónde puedan ir.",
    body: "No escribimos una política de privacidad y luego un producto. Construimos un producto que no puede traicionarla. No existe un servidor de MedRecord: sin cuenta, sin sincronización en la nube, sin analíticas. Los expedientes, el audio y las transcripciones se cifran con AES-256 y se guardan solo en tu iPhone.",
    points: [
      "Todos los expedientes, audios y transcripciones cifrados con AES-256-GCM en reposo.",
      "La transcripción de voz ocurre por completo en el dispositivo: el audio nunca se envía a terceros.",
      "Sin analíticas, sin rastreadores, sin SDKs de terceros recolectando datos.",
      "Sin cuenta y sin nube: nada que vulnerar, requerir judicialmente o vender.",
    ],
    cardLabel: "Datos que salen del dispositivo",
    cardValue: "0 bytes",
    cardNote: "Medido, no prometido.",
  },
  finalCta: {
    title: "Conserva el expediente. Conserva la confianza.",
    body: "MedRecord te da un flujo de consulta más rápido sin pedirle a tus pacientes que confíen en un servidor que no pueden ver.",
    button: "Descargar en el App Store",
    note: "iPhone · iOS 26+ · Español, English, Français y más.",
  },
  footer: {
    tagline: "Expedientes clínicos cifrados, en el dispositivo, para la práctica moderna.",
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
    updatedDate: LAST_UPDATED_ES,
    lede: "MedRecord se construyó alrededor de una sola convicción: el expediente médico más privado es el que nunca sale del dispositivo del médico. Esta política describe —con precisión y sin rodeos— qué hace y qué no hace la app con los datos.",
    sections: [
      {
        heading: "La versión corta",
        paras: [
          "No recopilamos ningún dato personal. No tenemos servidores, ni sistema de cuentas, ni analíticas. Todo lo que ingresas —expedientes, grabaciones de audio y transcripciones— se cifra y se guarda solo en tu iPhone. Ni nosotros ni nadie más podemos verlo.",
        ],
      },
      {
        heading: "Datos que recopilamos",
        paras: [
          "Ninguno. MedRecord no transmite tus datos a nosotros ni a terceros, porque no existe un servidor de MedRecord que los reciba. No conservamos ninguna copia de tus expedientes.",
        ],
      },
      {
        heading: "Datos almacenados en tu dispositivo",
        paras: ["La información que creas permanece en el dispositivo donde la creas:"],
        bullets: [
          "Expedientes de pacientes: nombres, datos demográficos, historia clínica, contactos y fotos de perfil opcionales.",
          "Grabaciones de audio de las consultas.",
          "Transcripciones y las notas clínicas derivadas de ellas.",
          "Citas que agendas a través de la app.",
        ],
      },
      {
        heading: "Cómo se protegen tus datos",
        paras: [
          "Todos los datos sensibles se cifran en reposo con AES-256-GCM (Apple CryptoKit). La clave de cifrado se genera en el primer inicio, se guarda en el Llavero (Keychain) del dispositivo, queda vinculada a ese único dispositivo y nunca sale de él en forma legible.",
          "El acceso a la app puede protegerse con Face ID, Touch ID u Optic ID, y la app se bloquea automáticamente tras un periodo de inactividad.",
        ],
      },
      {
        heading: "Micrófono y reconocimiento de voz",
        paras: [
          "MedRecord solicita acceso al micrófono únicamente para grabar consultas, y acceso al reconocimiento de voz únicamente para transcribirlas. La transcripción está configurada para ejecutarse en el dispositivo (se requiere reconocimiento on-device); el audio grabado no se envía a los servidores de Apple ni a ningún otro tercero para su procesamiento. Si el reconocimiento en el dispositivo no está disponible, simplemente no se realiza la transcripción, en lugar de recurrir a un servicio en red.",
        ],
      },
      {
        heading: "Otros permisos",
        paras: [
          "La app también puede solicitar lo siguiente, cada uno usado solo para el propósito indicado y nunca para transmitir datos fuera del dispositivo:",
        ],
        bullets: [
          "Calendario: para crear y gestionar eventos de citas en el calendario de tu dispositivo.",
          "Fotos: para adjuntar una foto de perfil opcional al expediente de un paciente.",
          "Face ID / Touch ID: para autenticar y desbloquear la app.",
        ],
      },
      {
        heading: "Terceros",
        paras: [
          "No hay ninguno. MedRecord no incluye publicidad, ni analíticas, ni reportes de fallos, ni SDKs de terceros que recopilen datos. Nada se comparte, porque nada se envía.",
        ],
      },
      {
        heading: "Rastreo",
        paras: [
          "MedRecord no te rastrea entre apps o sitios web, y no usa el identificador de publicidad del dispositivo. No hay perfilado ni datos vinculados a tu identidad en ningún servidor.",
        ],
      },
      {
        heading: "Privacidad de menores",
        paras: [
          "MedRecord es una herramienta profesional dirigida a profesionales de la salud y no está dirigida a menores. Como nosotros no recopilamos datos, no se recopilan datos de nadie.",
        ],
      },
      {
        heading: "Tu responsabilidad como clínico",
        paras: [
          "Como los datos del paciente viven en tu dispositivo, protegerlos es una responsabilidad compartida entre el cifrado de la app y tu propia higiene del dispositivo: usa un código de acceso y bloqueo biométrico, mantén iOS actualizado y usa la exportación de la app de forma responsable al compartir expedientes. Sigues siendo el responsable del tratamiento de los datos de tus pacientes según la normativa que te aplique.",
        ],
      },
      {
        heading: "Tus derechos y la eliminación de datos",
        paras: [
          "Como nunca recibimos tus datos, no hay nada que podamos eliminar en tu nombre. Puedes eliminar cualquier expediente dentro de la app, y al eliminar la app se borran todos sus datos locales. Para cualquier duda de privacidad, contáctanos en la dirección de abajo.",
        ],
      },
      {
        heading: "Cambios en esta política",
        paras: [
          "Si actualizamos esta política, revisaremos la fecha en la parte superior de esta página y publicaremos la nueva versión aquí antes de que entre en vigor.",
        ],
      },
      {
        heading: "Contacto",
        paras: [
          `Para cualquier consulta de privacidad, escribe a ${CONTACT_EMAIL}. Respondemos las solicitudes de privacidad en un plazo de 48 horas.`,
        ],
      },
    ],
    contactEmail: CONTACT_EMAIL,
  },
  supportPage: {
    badge: "Iteramos rápido y escuchamos",
    title: "Soporte",
    lede: "Una persona real lee cada mensaje. Cuéntanos qué falla, qué falta o qué te encantaría ver.",
    contactHeading: "Contáctanos",
    contactBody:
      "Escríbenos y responderemos en un plazo de 48 horas. Incluye el modelo de tu dispositivo y la versión de iOS: nos ayuda a reproducir cualquier cosa rápidamente.",
    contactEmail: CONTACT_EMAIL,
    responseNote: "Tiempo de respuesta habitual: menos de 48 horas.",
    faqHeading: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Dónde se almacenan los datos de mis pacientes?",
        a: "Solo en tu iPhone, cifrados con AES-256. MedRecord no tiene servidores y nunca sube tus datos, así que no existe una copia en la nube en ningún lugar.",
      },
      {
        q: "¿La transcripción envía mis grabaciones a la nube?",
        a: "No. La voz se transcribe en el dispositivo con el reconocedor on-device de Apple. El audio nunca sale de tu teléfono.",
      },
      {
        q: "¿Qué pasa con mis datos si elimino la app?",
        a: "Todos los datos locales se eliminan junto con la app. Como nada se guarda en un servidor, eliminar la app borra todo. Exporta primero los expedientes que quieras conservar.",
      },
      {
        q: "¿Puedo pasar mis expedientes a un iPhone nuevo?",
        a: "Usa la exportación a PDF para llevar expedientes individuales entre dispositivos. Como no hay sincronización en la nube, los expedientes no se transfieren automáticamente: es intencional, para mantener los datos en un único dispositivo de confianza.",
      },
      {
        q: "¿Por qué la app necesita el micrófono y el reconocimiento de voz?",
        a: "El micrófono se usa para grabar consultas y el reconocimiento de voz para transcribirlas en el dispositivo. Ambos se usan únicamente para ese fin.",
      },
      {
        q: "¿MedRecord es apto para uso clínico regulado?",
        a: "MedRecord cifra los datos en reposo y los mantiene en tu dispositivo. Tú sigues siendo el responsable del tratamiento y del cumplimiento de la normativa que aplique a tu práctica. Contáctanos con dudas específicas de cumplimiento.",
      },
    ],
    requirementsHeading: "Requisitos",
    requirements: [
      "iPhone con iOS 26 o posterior.",
      "Face ID, Touch ID o un código de acceso para el bloqueo de la app.",
      "Micrófono y reconocimiento de voz en el dispositivo para la transcripción.",
    ],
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
