/**
 * Configuración centralizada de contenidos, enlaces y datos de contacto de COMTech.
 *
 * IMPORTANTE: Los valores marcados con [PLACEHOLDER] están pensados para
 * reemplazarse rápidamente en un solo lugar cuando definan el dominio,
 * correo corporativo o WhatsApp oficial.
 */

/** Antepone la ruta base del sitio (p. ej. /comtech-web en GitHub Pages) a un asset de public/ */
export const asset = (path: string): string =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`

export const SITE_CONFIG = {
  brandName: 'COMTech',
  tagline: 'Estudio de Ingeniería de Software',
  heroBadgeLeft: 'Estudio de Desarrollo de Software',
  heroBadgeRight: 'Desde Chile para empresas y municipalidades',
  // [PLACEHOLDER] Datos de contacto temporalmente editables desde aquí
  email: 'contacto@comtech.cl',
  whatsappNumber: '56900000000',
  whatsappDisplay: '+56 9 0000 0000',
  location: 'Valparaíso y Santiago, Chile',
  githubUrl: 'https://github.com/blindjamin',
  linkedinUrl: '#contacto',
  responseSla: 'Respuesta en menos de 24 horas hábiles',
  // Opcional: configura PUBLIC_CONTACT_ENDPOINT en .env para enviar el formulario vía POST JSON
  contactEndpoint: import.meta.env.PUBLIC_CONTACT_ENDPOINT || '',
} as const

export interface NavLinkItem {
  label: string
  href: string
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Capacidades', href: '#capacidades' },
  { label: 'A.R.C.A.', href: '#caso-arca' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'FAQ', href: '#faq' },
]

export interface ServiceItem {
  id: string
  title: string
  description: string
  tone: 'violet' | 'indigo' | 'coral' | 'mint'
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-pwa',
    title: 'Plataformas Web & PWA',
    description:
      'Aplicaciones instalables y responsivas con React, Astro y TypeScript listas para uso ciudadano o corporativo.',
    tone: 'mint',
  },
  {
    id: 'custom-govtech',
    title: 'Sistemas a Medida & GovTech',
    description:
      'APIs REST modulares en NestJS, control por rol (RBAC) y paneles operativos con trazabilidad real.',
    tone: 'indigo',
  },
  {
    id: 'ux-product',
    title: 'Diseño UX/UI y Producto',
    description:
      'Flujos centrados en personas, prototipos validados y accesibilidad aplicada sin fricción.',
    tone: 'coral',
  },
  {
    id: 'security-cloud',
    title: 'Seguridad, QA & Google Cloud',
    description:
      'Pruebas automatizadas, resguardo alineado a la Ley 21.719 y despliegue económico en Cloud Run.',
    tone: 'violet',
  },
]

export interface RevioControlRow {
  id: string
  title: string
  subtitle: string
}

export const REVIO_CONTROL_ROWS: RevioControlRow[] = [
  {
    id: 'retiro',
    title: 'Solicitud de Retiro',
    subtitle: 'Registro ciudadano con foto y catálogo comunal',
  },
  {
    id: 'panel',
    title: 'Panel Municipal',
    subtitle: 'Revisión, mapa de calor y derivación por lotes',
  },
  {
    id: 'marketplace',
    title: 'Marketplace Vecinal',
    subtitle: 'Reutilización entre vecinos y Circular Credits',
  },
  {
    id: 'auditoria',
    title: 'Auditoría & Roles',
    subtitle: 'ClaveÚnica, RolesGuard y exportación CSV/XLSX',
  },
]

export interface RevioPipelineState {
  id: string
  label: string
  detail: string
}

export const REVIO_PIPELINE_STATES: RevioPipelineState[] = [
  {
    id: 'tests',
    label: '672 Tests OK',
    detail: 'Suites unitarias verificadas en backend',
  },
  {
    id: 'cloud',
    label: 'Cloud Run Ready',
    detail: 'Contenedor Nginx en southamerica-west1',
  },
  {
    id: 'arca',
    label: 'A.R.C.A. Activo',
    detail: '76 endpoints REST · Santo Domingo',
  },
]

export interface ArcaScreen {
  id: string
  label: string
  kind: 'desktop' | 'mobile'
  image: string
  caption: string
}

export const ARCA_SCREENS: ArcaScreen[] = [
  {
    id: 'metricas',
    label: 'Panel de Métricas',
    kind: 'desktop',
    image: asset('/arca/panel-metricas.jpg'),
    caption:
      'Indicadores de solicitudes, tiempos de revisión y categorías de residuos para gestión municipal.',
  },
  {
    id: 'solicitudes',
    label: 'Solicitudes',
    kind: 'desktop',
    image: asset('/arca/panel-solicitudes.jpg'),
    caption:
      'Flujo de revisión por estados en tiempo real para funcionarios municipales.',
  },
  {
    id: 'derivacion',
    label: 'Derivación Excel',
    kind: 'desktop',
    image: asset('/arca/panel-derivacion.jpg'),
    caption:
      'Generación de lotes aprobados para empresa operadora protegiendo los datos del vecino.',
  },
  {
    id: 'app-vecino',
    label: 'App Vecino PWA',
    kind: 'mobile',
    image: asset('/arca/app-inicio.jpg'),
    caption:
      'PWA instalable para solicitar retiros, seguir estados y participar en economía circular.',
  },
  {
    id: 'marketplace',
    label: 'Marketplace',
    kind: 'mobile',
    image: asset('/arca/app-marketplace.jpg'),
    caption:
      'Intercambio y regalo de enseres entre vecinos antes de convertirse en residuo.',
  },
]

export const ARCA_CASE = {
  eyebrow: 'Producto Estrella · A.R.C.A.',
  title: 'Gestión municipal moderna con A.R.C.A.',
  client: 'Ilustre Municipalidad de Santo Domingo',
  subtitle:
    'Plataforma web y PWA desarrollada de punta a punta para digitalizar retiros voluminosos, panel operativo municipal y economía circular vecinal.',
  metrics: [
    { value: '76', label: 'Endpoints REST' },
    { value: '672', label: 'Tests backend' },
    { value: '114+', label: 'PRs integrados' },
    { value: '22', label: 'Entidades TypeORM' },
  ],
}

export interface EngagementModel {
  id: string
  audience: string
  title: string
  description: string
  badge?: string
  featured?: boolean
  ctaLabel: string
  ctaTopic: ContactTopic
  points: string[]
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'custom-software',
    audience: 'Empresas y Organizaciones',
    title: 'Desarrollo de Software a Medida',
    description:
      'Construimos plataformas web, sistemas internos y APIs adaptadas a tu operación, con entregas iterativas y código 100% tuyo.',
    featured: false,
    ctaLabel: 'Cotizar proyecto a medida',
    ctaTopic: 'Software a Medida',
    points: [
      'Levantamiento técnico, UX/UI y arquitectura antes de programar',
      'Sprints quincenales con avances verificables en ambiente real',
      'Propiedad total del código fuente, repositorio y documentación',
      'Despliegue optimizado en Google Cloud según tu presupuesto',
    ],
  },
  {
    id: 'arca-municipal',
    audience: 'Municipalidades y Sector Público',
    title: 'Implementar A.R.C.A. en tu Comuna',
    description:
      'Lleva una plataforma probada en operación municipal para digitalizar retiros voluminosos, atención vecinal y trazabilidad ambiental.',
    badge: 'Probado en Santo Domingo',
    featured: true,
    ctaLabel: 'Solicitar demo municipal',
    ctaTopic: 'Demo A.R.C.A. (Municipalidad)',
    points: [
      'Adaptación de catálogo de residuos, tarifas y flujos comunales',
      'Panel operativo municipal con mapas, auditoría CSV/XLSX y roles',
      'Integración preparada para ClaveÚnica y Ley 21.719',
      'Acompañamiento técnico de puesta en marcha y capacitación',
    ],
  },
]

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Descubrimiento',
    description:
      'Entendemos tu operación real, usuarios y restricciones antes de escribir la primera línea.',
  },
  {
    number: '02',
    title: 'Arquitectura & UX',
    description:
      'Definimos flujos navegables, modelo de datos y criterios de seguridad con entregables visibles.',
  },
  {
    number: '03',
    title: 'Sprints + QA',
    description:
      'Iteramos con Scrum, revisiones de código y pruebas automatizadas sin deuda oculta.',
  },
  {
    number: '04',
    title: 'Google Cloud & Handover',
    description:
      'Publicamos con HTTPS, monitoreo de salud y documentación técnica completa.',
  },
]

export const TECH_STACK: string[] = [
  'React',
  'TypeScript',
  'Astro',
  'NestJS',
  'Node.js',
  'MySQL / PostgreSQL',
  'Tailwind CSS',
  'Docker',
  'Google Cloud',
  'GitHub Actions',
]

export interface TeamMember {
  name: string
  initials: string
  role: string
  focus: string
  accent: 'violet' | 'indigo' | 'mint' | 'coral' | 'slate'
  photo: string
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Benjamín Paicil',
    initials: 'BP',
    role: 'Scrum Master · Seguridad & Panel',
    focus: 'Coordinación ágil, paneles administrativos y despliegue seguro en la nube.',
    accent: 'violet',
    photo: asset('/team/benjamin.webp'),
  },
  {
    name: 'Miguel Segovia',
    initials: 'MS',
    role: 'Product Owner · Seguridad',
    focus: 'Visión de producto, priorización de alcance y controles de seguridad.',
    accent: 'indigo',
    photo: asset('/team/miguel.webp'),
  },
  {
    name: 'Maximiliano López',
    initials: 'ML',
    role: 'Desarrollo Front-End',
    focus: 'Interfaces web y PWAs responsivas en React, TypeScript y movimiento fluido.',
    accent: 'mint',
    photo: asset('/team/maximiliano.webp'),
  },
  {
    name: 'Javier Figueroa',
    initials: 'JF',
    role: 'Desarrollo Back-End',
    focus: 'APIs REST en NestJS, bases de datos relacionales y suites de tests.',
    accent: 'coral',
    photo: asset('/team/javier.webp'),
  },
  {
    name: 'Ana Araya',
    initials: 'AA',
    role: 'Diseño UX/UI & QA',
    focus: 'Investigación con usuarios, sistemas de diseño y aseguramiento de calidad.',
    accent: 'slate',
    photo: asset('/team/ana.webp'),
  },
]

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'arca-demo',
    question: '¿Cómo funciona una demo o implementación de A.R.C.A. para una municipalidad?',
    answer:
      'Agendamos una sesión técnica y operativa con el equipo municipal para mostrar los módulos en vivo (PWA vecinal, panel de gestión, auditoría y marketplace). Luego adaptamos catálogo, permisos y despliegue al contexto de tu comuna.',
  },
  {
    id: 'alcance-tiempos',
    question: '¿Cuánto demora llevar un desarrollo a medida a producción?',
    answer:
      'Un MVP funcional con diseño UX/UI, backend documentado y despliegue en Google Cloud suele tomar entre 6 y 10 semanas según integraciones. Para sitios corporativos o landings de producto, entre 2 y 4 semanas.',
  },
  {
    id: 'metodologia',
    question: '¿Cómo trabajan y cómo sigo el avance del proyecto?',
    answer:
      'Trabajamos en sprints cortos con demostraciones periódicas sobre un ambiente de pruebas real. Cada cambio pasa por revisión de código y criterios de aceptación claros antes de integrarse.',
  },
  {
    id: 'propiedad-codigo',
    question: '¿El código fuente y la infraestructura quedan a nombre del cliente?',
    answer:
      'Sí, en proyectos a medida todo el código, repositorios, infraestructura en Google Cloud y documentación técnica de handover quedan bajo propiedad del cliente, sin dependencias cerradas.',
  },
  {
    id: 'google-cloud',
    question: '¿Se encargan también del despliegue y operación en Google Cloud?',
    answer:
      'Sí. Preparamos contenedores listos para Cloud Run o máquinas virtuales con HTTPS automático, variables de entorno separadas y configuración eficiente para mantener costos controlados.',
  },
]

export const CONTACT_TOPICS = [
  'Demo A.R.C.A. (Municipalidad)',
  'Software a Medida',
  'Diseño UX/UI',
  'Consultoría / Cloud',
] as const

export type ContactTopic = (typeof CONTACT_TOPICS)[number]
