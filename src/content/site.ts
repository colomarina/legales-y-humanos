/*
 * Contenido del sitio.
 * -----------------------------------------------------------------------------
 * Todos los textos provienen del proyecto /estructura, aprobado por las clientas.
 * No se inventa informacion: lo que falta queda marcado con `pendiente: true`.
 */

import type { IconName } from '@/components/ui/Icon'

export type Discipline = 'rrhh' | 'juridico'

export type Accent = 'warm' | 'blue'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export interface Photo {
  src: string
  alt: string
  width: number
  height: number
}

export interface NavLink {
  label: string
  href: string
}

export interface Profile {
  name: string
  discipline: string
  tone: Discipline
  role: string
  bio: string
  credential?: string
  photo: Photo
}

export interface ServiceItem {
  title: string
  text: string
  icon: IconName
  accent: Accent
}

export interface ProcessStep {
  title: string
  text: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqGroup {
  id: 'empresas' | 'particulares'
  tone: Discipline
  label: string
  items: FaqItem[]
}

export interface ContactChannel {
  id: 'empresas' | 'particulares'
  index: string
  tone: Discipline
  label: string
  description: string
  email: string
  /** Formato local, para mostrar. */
  phone: string
  /** E.164 con el 9 de celular argentino. */
  phoneHref: string
  whatsapp: string
}

export const brand = {
  name: 'Legales y Humanos',
  legalName: 'Bogarsukoff & Baldaro Asoc.',
  tagline: 'Dos profesiones. Una mirada integral.',
  location: 'La Plata · Argentina',
} as const

/** Navegación de escritorio: no incluye Contacto, que vive en el botón del header. */
export const navLinks: NavLink[] = [
  { label: 'Nosotras', href: '#nosotras' },
  { label: 'Empresas', href: '#empresas' },
  { label: 'Particulares', href: '#particulares' },
  { label: 'Cómo trabajamos', href: '#metodo' },
  { label: 'Preguntas', href: '#preguntas' },
]

/** Navegación móvil: lista completa y numerada. */
export const mobileNavLinks: NavLink[] = [
  { label: 'Nosotras', href: '#nosotras' },
  { label: 'Servicios para empresas', href: '#empresas' },
  { label: 'Servicios para particulares', href: '#particulares' },
  { label: 'Cómo trabajamos', href: '#metodo' },
  { label: 'Preguntas frecuentes', href: '#preguntas' },
  { label: 'Contacto', href: '#contacto' },
]

export const hero = {
  /* "Dos profesiones. Una mirada integral." partido en dos para el corte de
     línea deliberado de la dirección visual. El acento va en la segunda. */
  leadLines: ['Dos profesiones.', 'Una mirada integral.'],
  description:
    'Somos una consultora jurídica y de Recursos Humanos que combina conocimiento, experiencia y cercanía para acompañar a empresas y particulares.',
  descriptionShort:
    'Somos una consultora jurídica y de Recursos Humanos que combina conocimiento, experiencia y cercanía.',
  primaryCta: { label: 'Conocé nuestros servicios', href: '#empresas' },
  secondaryCta: { label: 'Contactanos', href: '#contacto' },
  photo: {
    src: asset('fotos/estudio.webp'),
    alt: 'Sala de reuniones del estudio, con el logo de Bogarsukoff & Baldaro en la pared',
    width: 1200,
    height: 1200,
  } satisfies Photo,
  photoWideSrcSet: [1280, 1920, 2560]
    .map((width) => `${asset(`fotos/estudio-ancho-${width}.webp`)} ${width}w`)
    .join(', '),
} as const

export const nosotras = {
  number: '01 — Nosotras',
  title: 'Las profesionales detrás de',
  titleAccent: 'Legales y Humanos.',
  profiles: [
    {
      name: 'Antonella Baldaro',
      discipline: 'Recursos Humanos',
      tone: 'rrhh',
      role: 'Profesional de Recursos Humanos. Cofundadora y titular.',
      bio: 'Acompaña a empresas en la gestión de personas, las relaciones laborales y la organización de sus procesos de Recursos Humanos.',
      photo: {
        src: asset('fotos/antonella.webp'),
        alt: 'Antonella Baldaro sentada a su escritorio en el estudio',
        width: 1000,
        height: 1250,
      },
    },
    {
      name: 'Brenda Bogarsukoff',
      discipline: 'Asesoramiento jurídico',
      tone: 'juridico',
      role: 'Abogada. Cofundadora y titular.',
      credential: 'T° 63 F° 186 CALP',
      bio: 'Brinda asesoramiento jurídico a empresas y particulares, con especial atención a las relaciones laborales y la prevención de conflictos.',
      photo: {
        src: asset('fotos/brenda.webp'),
        alt: 'Brenda Bogarsukoff sentada a su escritorio en el estudio',
        width: 1000,
        height: 1250,
      },
    },
  ] satisfies Profile[],
  banner: {
    lineOne: 'Dos profesiones.',
    lineTwo: 'Una mirada integral.',
    caption: 'Legales y Humanos · La Plata',
    photo: {
      src: asset('fotos/antonella-y-brenda.webp'),
      alt: 'Antonella Baldaro y Brenda Bogarsukoff sentadas juntas a una mesa del estudio',
      width: 900,
      height: 1200,
    } satisfies Photo,
  },
} as const

export const empresas = {
  number: '02 — Empresas',
  kicker: 'Servicios integrales',
  title: '¿Cómo podemos acompañar',
  titleAccent: 'a tu empresa?',
  intro:
    'Brindamos servicios de Recursos Humanos y asesoramiento jurídico laboral, adaptados a las necesidades de cada organización.',
  services: [
    {
      title: 'Gestión de Recursos Humanos',
      text: 'Te acompañamos en la administración y organización del personal, con procesos claros, ordenados y eficientes.',
      icon: 'people',
      accent: 'warm',
    },
    {
      title: 'Asesoramiento en Relaciones Laborales',
      text: 'Brindamos orientación legal en la gestión del vínculo laboral, la aplicación de la normativa y la prevención de conflictos.',
      icon: 'scale',
      accent: 'blue',
    },
    {
      title: 'Procesos y Organización',
      text: 'Diseñamos y ordenamos políticas, circuitos y documentación interna para una operación más clara, segura y previsible.',
      icon: 'layers',
      accent: 'blue',
    },
    {
      title: 'Selección y Reclutamiento',
      text: 'Identificamos y evaluamos perfiles alineados a las necesidades y la cultura de tu equipo.',
      icon: 'person',
      accent: 'warm',
    },
  ] satisfies ServiceItem[],
  cta: {
    eyebrow: 'Una solución a tu medida',
    title: '¿Tu empresa necesita otro tipo de asesoramiento?',
    text: 'Contanos qué necesitás y evaluaremos cómo podemos acompañarte.',
    label: 'Solicitar asesoramiento',
    href: '#contacto',
  },
} as const

export const particulares = {
  number: '03 — Particulares',
  kicker: 'Asesoramiento jurídico',
  title: 'Servicios para particulares.',
  intro: 'Brindamos asesoramiento y representación jurídica a particulares en distintas áreas del Derecho.',
  services: [
    {
      title: 'Derecho Laboral',
      text: 'Asesoramiento y representación en relaciones laborales, conflictos y reclamos.',
      icon: 'scale',
      accent: 'warm',
    },
    {
      title: 'Derecho Previsional',
      text: 'Gestión y asesoramiento en trámites y prestaciones ante organismos previsionales.',
      icon: 'coins',
      accent: 'blue',
    },
    {
      title: 'Derecho Sucesorio',
      text: 'Acompañamiento integral en sucesiones, declaratorias y trámites registrales.',
      icon: 'document',
      accent: 'blue',
    },
    {
      title: 'Consultar por otras ramas del Derecho',
      text: 'Analizamos tu caso y te orientamos según la necesidad.',
      icon: 'grid',
      accent: 'warm',
    },
  ] satisfies ServiceItem[],
  cta: {
    text: '¿Necesitás asesoramiento jurídico?',
    label: 'Realizar una consulta',
    href: '#contacto',
  },
} as const

export const metodo = {
  number: '04 — Nuestro método',
  kicker: 'Simple, claro y cercano',
  title: 'Cómo trabajamos.',
  steps: [
    { title: 'Contacto inicial', text: 'Nos contás tu situación, inquietud o necesidad.' },
    { title: 'Análisis', text: 'Estudiamos el contexto desde una perspectiva integral.' },
    { title: 'Propuesta', text: 'Definimos un camino de trabajo claro y a medida.' },
    { title: 'Acompañamiento', text: 'Avanzamos con cercanía, criterio y seguimiento.' },
  ] satisfies ProcessStep[],
} as const

export const preguntas = {
  number: '05 — Preguntas frecuentes',
  title: 'Lo que más',
  titleAccent: 'nos preguntan.',
  switchLabel: 'Ver las preguntas de',
  groups: [
    {
      id: 'empresas',
      tone: 'rrhh',
      label: 'Empresas',
      items: [
        {
          question: '¿Qué servicios ofrecen a las empresas?',
          answer:
            'Somos una consultora especializada en Recursos Humanos y Derecho Laboral para empresas, con sede en La Plata. Brindamos servicios de selección y reclutamiento de personal, gestión de Recursos Humanos, organización interna y asesoramiento jurídico laboral, integrando ambas disciplinas para ofrecer soluciones adaptadas a cada organización.',
        },
        {
          question: '¿Trabajan con pequeñas y medianas empresas?',
          answer:
            'Sí. Acompañamos a PyMEs y empresas de distintos tamaños que buscan profesionalizar la gestión de su personal, mejorar sus procesos internos y prevenir conflictos laborales.',
        },
        {
          question: '¿Pueden trabajar como departamento externo de Recursos Humanos?',
          answer:
            'Sí. Trabajamos como consultora externa de Recursos Humanos para empresas que no cuentan con un área propia o que necesitan complementar y fortalecer su gestión interna, adaptando nuestros servicios a las necesidades de cada organización.',
        },
        {
          question: '¿Cómo es el proceso de selección y reclutamiento de personal?',
          answer:
            'Identificamos las necesidades de la empresa y definimos el perfil del puesto. Luego realizamos la búsqueda, preselección, entrevistas y evaluación de candidatos, considerando las características y cultura de cada organización.',
        },
        {
          question: '¿Pueden ayudarnos a organizar los puestos y las funciones del personal?',
          answer:
            'Sí. Trabajamos en la definición de puestos, roles, responsabilidades, funciones y procedimientos internos, favoreciendo una organización más clara y eficiente.',
        },
        {
          question: '¿Brindan asesoramiento ante situaciones o conflictos laborales?',
          answer:
            'Sí. Asesoramos a las empresas en cuestiones vinculadas con las relaciones laborales, documentación del personal, medidas disciplinarias, comunicaciones laborales, desvinculaciones y prevención de conflictos, integrando la perspectiva jurídica y de Recursos Humanos.',
        },
        {
          question: '¿Podemos contratar un servicio puntual o un asesoramiento mensual?',
          answer:
            'Sí. Ofrecemos servicios específicos y modalidades de acompañamiento continuo, adaptados a las necesidades y estructura de cada empresa.',
        },
        {
          question: '¿Trabajan únicamente con empresas de La Plata?',
          answer:
            'No. Contamos con atención presencial en La Plata y brindamos asesoramiento y servicios de manera remota a empresas de todo el país.',
        },
        {
          question: '¿Cómo podemos contratar sus servicios?',
          answer:
            'El primer paso es coordinar una reunión para conocer la empresa, sus necesidades y los objetivos que busca alcanzar. A partir de ese diagnóstico, elaboramos una propuesta de trabajo personalizada.',
        },
      ],
    },
    {
      id: 'particulares',
      tone: 'juridico',
      label: 'Particulares',
      items: [
        {
          question: '¿Qué áreas del Derecho atienden?',
          answer:
            'Brindamos asesoramiento jurídico en distintas áreas del Derecho, incluyendo Derecho Civil, Derecho Previsional y Derecho Sucesorio, entre otras. Evaluamos cada consulta de manera particular para ofrecer una respuesta acorde a las necesidades de cada persona.',
        },
        {
          question: '¿Puedo realizar una consulta antes de iniciar una acción o trámite legal?',
          answer:
            'Sí. Podés realizar una consulta para analizar tu situación, conocer las alternativas disponibles y recibir orientación sobre los pasos a seguir.',
        },
        {
          question: '¿Cómo sé qué tipo de asesoramiento necesito?',
          answer:
            'En una primera instancia evaluamos tu consulta para identificar el área del Derecho involucrada y determinar cómo podemos ayudarte.',
        },
        {
          question: '¿Atienden consultas de manera presencial y virtual?',
          answer:
            'Sí. Ofrecemos atención presencial en La Plata y consultas virtuales, según las características de cada caso.',
        },
        {
          question: '¿Cómo puedo solicitar una consulta?',
          answer:
            'Podés comunicarte con nosotras a través de los medios de contacto disponibles en nuestra página para coordinar una entrevista.',
        },
      ],
    },
  ] satisfies FaqGroup[],
} as const

const EMAIL_EMPRESAS = 'Bogarsukoffbaldaroasoc@gmail.com'
const EMAIL_PARTICULARES = 'consultas.estudiobb@gmail.com'

const whatsappLink = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`

/**
 * Los dos recorridos de contacto, con el color de su disciplina.
 * Ambos teléfonos son celulares, así que los dos ofrecen WhatsApp y llamada.
 */
export const contactChannels: ContactChannel[] = [
  {
    id: 'empresas',
    index: '01',
    tone: 'rrhh',
    label: 'Empresas',
    description: 'Recursos Humanos y asesoramiento jurídico laboral para organizaciones.',
    email: EMAIL_EMPRESAS,
    phone: '221 579-0446',
    phoneHref: '+5492215790446',
    whatsapp: whatsappLink(
      '5492215790446',
      'Hola, les escribo desde la web por una consulta para mi empresa.',
    ),
  },
  {
    id: 'particulares',
    index: '02',
    tone: 'juridico',
    label: 'Particulares',
    description: 'Asesoramiento y representación jurídica en distintas áreas del Derecho.',
    email: EMAIL_PARTICULARES,
    phone: '221 435-3373',
    phoneHref: '+5492214353373',
    whatsapp: whatsappLink(
      '5492214353373',
      'Hola, les escribo desde la web por una consulta como particular.',
    ),
  },
]

export const DIRECCION_ID = 'direccion'

export const oficina = {
  label: 'La consultora',
  title: 'Te esperamos en el piso 4,',
  titleAccent: 'oficinas B y C.',
  text: 'Un espacio tranquilo para hablar de tu situación con tiempo. Si te queda más cómodo, también lo resolvemos por WhatsApp o videollamada.',
  directionsLabel: 'Cómo llegar',
  directionsHref: `#${DIRECCION_ID}`,
  meetingRoom: {
    src: asset('fotos/oficina-sala.webp'),
    alt: 'Sala de reuniones del estudio: una mesa clara con sillas blancas, el logo de Bogarsukoff & Baldaro en la pared y una ventana con árboles',
    width: 1000,
    height: 1250,
  } satisfies Photo,
  tour: {
    src: asset('fotos/oficina-recorrido.mp4'),
    poster: asset('fotos/oficina-recorrido-poster.webp'),
    label: 'Recorrido de 15 segundos por el estudio: la sala de reuniones con el logo, los escritorios y el cartel de la entrada',
    playLabel: 'Ver recorrido',
    replayLabel: 'Volver a ver',
  },
} as const

export const contacto = {
  number: '06 — Contacto',
  title: 'Hablemos de',
  titleAccent: 'tu consulta.',
  text: 'Estamos para escuchar tu situación y ayudarte a encontrar un camino claro.',
  /* Etiqueta del selector de recorrido: es la única decisión que se le pide
     al visitante, y de ella dependen los datos de contacto y el destino
     del formulario. */
  channelsLabel: '¿Sobre qué querés consultarnos?',
  address: {
    label: 'Dirección',
    lines: ['Calle 49 n° 876, piso 4, oficinas B y C', 'La Plata, Buenos Aires'],
    mapsLabel: 'Ver en Google Maps',
    mapsHref: 'https://maps.app.goo.gl/DiwHJk4yerCjXsSj6',
    map: {
      title: 'Ubicación del estudio en Google Maps',
      loadLabel: 'Ver mapa',
      loadHint: 'Se carga desde Google Maps',
      previewSrc: asset('fotos/mapa-estudio.webp'),
      previewCredit: '© OpenStreetMap',
      embedSrc:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3271.482454305515!2d-57.958503823497274!3d-34.91943537424208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a2e7eafab050b1%3A0xb051af663a504100!2sBogarsukoff%20%26%20Baldaro%20Asoc.%20Consultoria%20Juridica%20y%20de%20Recursos%20Humanos!5e0!3m2!1ses!2sar!4v1795015259028!5m2!1ses!2sar',
    },
  },
  modality: {
    label: 'Modalidad',
    lines: ['Consultas presenciales y virtuales'],
  },
  social: {
    label: 'Seguinos en Instagram',
    accounts: [
      { handle: '@legalesyhumanos.rrhh', href: 'https://www.instagram.com/legalesyhumanos.rrhh' },
      { handle: '@legalesyhumanos_', href: 'https://www.instagram.com/legalesyhumanos_' },
    ],
  },
  form: {
    heading: 'Formulario de contacto',
    text: 'Completá tus datos y contanos brevemente cómo podemos ayudarte.',
    consent: 'Acepto que mis datos sean utilizados para responder esta consulta.',
    submitLabel: 'Enviar consulta',
    successTitle: 'Gracias por escribirnos.',
    successText: 'Tu consulta quedó preparada para ser enviada.',
    successHint:
      'Se abrió tu programa de correo con la consulta completa. Revisala y tocá enviar para que nos llegue.',
    resetLabel: 'Enviar otra consulta',
  },
} as const

export const seo = {
  title: 'Legales y Humanos · Consultora de RRHH y jurídica en La Plata',
  description:
    'Recursos Humanos y asesoramiento jurídico laboral para empresas y pymes en La Plata. Selección de personal, derecho laboral, sucesiones y previsional.',
  image: {
    path: 'og-imagen.jpg',
    width: 1200,
    height: 630,
    alt: 'Sala de reuniones de Legales y Humanos en La Plata, con el logo de Bogarsukoff & Baldaro en la pared',
  },
} as const

export const estudio = {
  foundingYear: '2024',
  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:30',
    closes: '16:00',
  },
  geo: { latitude: -34.9194354, longitude: -57.9585038 },
  address: {
    street: 'Calle 49 n° 876, piso 4, oficinas B y C',
    locality: 'La Plata',
    region: 'Buenos Aires',
    country: 'AR',
  },
  bar: 'Colegio de Abogados de La Plata',
} as const

export const footer = {
  taglineLines: ['Dos profesiones.', 'Una mirada integral.'],
  backToTop: 'Volver arriba',
  meta: ['Consultora Jurídica y de Recursos Humanos', 'La Plata · Argentina'],
  privacy:
    'Usamos Google Analytics para saber, de forma anónima, cómo se usa este sitio. Lo que nos escribas por el formulario, WhatsApp o mail lo usamos solo para responder tu consulta.',
} as const
