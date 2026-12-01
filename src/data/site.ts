/**
 * Configuración centralizada de contenidos, enlaces y datos de contacto de COMTech.
 *
 * IMPORTANTE: Los valores marcados con [PLACEHOLDER] están pensados para
 * reemplazarse rápidamente en un solo lugar cuando definan el dominio,
 * correo corporativo, WhatsApp oficial o fotos del equipo.
 */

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
  { label: 'A.R.C.A.', href: '#caso-arca' },
  { label: 'Modalidades', href: '#modalidades' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'FAQ', href: '#faq' },
]

export interface ServiceItem {
  id: string
  title: string
  description: string
  tag: string
  tone: 'violet' | 'indigo' | 'coral' | 'mint'
  span: 'wide' | 'standard'
  deliverables: string[]
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-pwa',
    title: 'Plataformas Web & PWA',
    description:
      'Aplicaciones web rápidas, instalables en móvil y diseñadas para operación real en terreno o escritorio, construidas con React, Astro y TypeScript.',
    tag: 'Frontend & Producto',
    tone: 'violet',
    span: 'wide',
    deliverables: ['Interfaces responsivas', 'Experiencia instalable PWA', 'Rendimiento optimizado'],
  },
  {
    id: 'custom-govtech',
    title: 'Sistemas a Medida & GovTech',
    description:
      'Backends modulares con APIs REST documentadas, control de acceso por rol (RBAC), auditoría y paneles operativos para empresas y municipalidades.',
    tag: 'Backend & Arquitectura',
    tone: 'indigo',
    span: 'standard',
    deliverables: ['APIs NestJS / Node.js', 'Control de acceso RBAC', 'Paneles operativos'],
  },
  {
    id: 'ux-product',
    title: 'Diseño UX/UI y Producto',
    description:
      'Del levantamiento con usuarios al prototipo validado y sistema de diseño consistente, priorizando accesibilidad y baja fricción operativa.',
    tag: 'Experiencia de Usuario',
    tone: 'coral',
    span: 'standard',
    deliverables: ['Flujos validados', 'Sistemas de diseño', 'Accesibilidad WCAG'],
  },
  {
    id: 'security-cloud',
    title: 'Seguridad, QA & Google Cloud',
    description:
      'Pruebas automatizadas en backend, resguardo de datos personales alineado con la Ley 21.719 y despliegue reproducible en Google Cloud.',
    tag: 'Calidad & Nube',
    tone: 'mint',
    span: 'wide',
    deliverables: ['Suites de tests unitarios', 'Auditoría y privacidad', 'Despliegue en GCP'],
  },
]

export interface ArcaModule {
  id: string
  title: string
  shortLabel: string
  summary: string
  badge: string
  highlights: string[]
  stack: string[]
}

export const ARCA_CASE = {
  eyebrow: 'Producto & Caso de Éxito',
  title: 'A.R.C.A. — Plataforma municipal de gestión de residuos voluminosos',
  client: 'Desarrollado para la Ilustre Municipalidad de Santo Domingo',
  subtitle:
    'Digitalizamos el ciclo completo de solicitudes ciudadanas, coordinación operativa municipal y economía circular vecinal en una PWA lista para adaptarse a nuevas comunas.',
  metrics: [
    { value: '76', label: 'Endpoints REST en controladores' },
    { value: '672', label: 'Tests automatizados en backend' },
    { value: '114+', label: 'Pull Requests integrados' },
    { value: '22', label: 'Entidades de datos TypeORM' },
  ],
  modules: [
    {
      id: 'retiros',
      title: 'Ciclo de Retiros Ciudadanos',
      shortLabel: 'Ciclo de Retiros',
      summary:
        'Flujo guiado desde PWA para que vecinos registren enseres desde catálogo municipal, reciban validación operativa y sigan cada estado hasta completar el retiro.',
      badge: 'PWA Ciudadana',
      highlights: [
        'Registro con fotografía y selección de catálogo comunal',
        'Seguimiento transparente de estados por solicitud',
        'Integración de flujo de pago y comprobantes digitales',
      ],
      stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'PWA'],
    },
    {
      id: 'panel',
      title: 'Panel Operativo Municipal',
      shortLabel: 'Panel Municipal',
      summary:
        'Consola administrativa para funcionarios municipales con visualización territorial en mapa, gestión de solicitudes, avisos comunitarios y moderación centralizada.',
      badge: 'Operación Territorial',
      highlights: [
        'Visualización geográfica interactiva con Leaflet',
        'Gestión de solicitudes, avisos y reportes vecinales',
        'Exportación de registros e indicadores operativos',
      ],
      stack: ['React Router', 'Leaflet', 'NestJS', 'MySQL'],
    },
    {
      id: 'marketplace',
      title: 'Marketplace Vecinal & Créditos',
      shortLabel: 'Marketplace Vecinal',
      summary:
        'Espacio comunitario para incentivar la reutilización de enseres entre vecinos antes de convertirse en desecho, con chat interno y moderación.',
      badge: 'Economía Circular',
      highlights: [
        'Publicación de artículos y mensajería directa entre usuarios',
        'Emisión de Circular Credits por participación comunitaria',
        'Sistema de denuncias y moderación municipal integrada',
      ],
      stack: ['Chat Interno', 'TypeORM', '24 Migraciones'],
    },
    {
      id: 'seguridad',
      title: 'Seguridad, Roles & Auditoría',
      shortLabel: 'Seguridad & Auditoría',
      summary:
        'Arquitectura pensada para entorno público: flujo de autenticación con ClaveÚnica, control granular por rol y trazabilidad exportable de acciones administrativas.',
      badge: 'Arquitectura Verificada',
      highlights: [
        'Flujo de sesión con ClaveÚnica y RolesGuard en rutas críticas',
        'Módulo de auditoría con exportación CSV y XLSX',
        'Diseño guiado por principios de la Ley 21.719 de datos personales',
      ],
      stack: ['ClaveÚnica', 'RolesGuard', '672 Tests', 'Google Cloud'],
    },
  ] as ArcaModule[],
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
      'Construimos plataformas web, sistemas internos y APIs desde cero adaptadas a tu operación, con entregas iterativas y código 100% tuyo.',
    featured: false,
    ctaLabel: 'Cotizar proyecto a medida',
    ctaTopic: 'Software a Medida',
    points: [
      'Levantamiento técnico, UX/UI y arquitectura antes de programar',
      'Sprints quincenales con avances verificables en ambiente de pruebas',
      'Propiedad total del código fuente, repositorio y documentación',
      'Despliegue optimizado en Google Cloud según tu presupuesto',
    ],
  },
  {
    id: 'arca-municipal',
    audience: 'Municipalidades y Sector Público',
    title: 'Implementar A.R.C.A. en tu Comuna',
    description:
      'Lleva una plataforma probada en operación municipal para digitalizar retiros voluminosos, atención vecinal y trazabilidad ambiental en tu municipio.',
    badge: 'Probado en Santo Domingo',
    featured: true,
    ctaLabel: 'Solicitar demo municipal',
    ctaTopic: 'Demo A.R.C.A. (Municipalidad)',
    points: [
      'Adaptación de catálogo de residuos, tarifas y flujos locales',
      'Panel operativo municipal con mapas, auditoría CSV/XLSX y roles',
      'Integración preparada para ClaveÚnica y protección de datos',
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
      'Entendemos tu operación real, usuarios y restricciones normativas o técnicas antes de escribir la primera línea de código.',
  },
  {
    number: '02',
    title: 'Arquitectura & UX',
    description:
      'Definimos flujos navegables, modelo de datos, contratos de API y criterios de seguridad con entregables visibles desde el inicio.',
  },
  {
    number: '03',
    title: 'Sprints + QA',
    description:
      'Iteramos con metodología Scrum, Pull Requests revisados por pares y pruebas automatizadas para mantener calidad sin deuda oculta.',
  },
  {
    number: '04',
    title: 'Google Cloud & Handover',
    description:
      'Publicamos en la nube con HTTPS, monitoreo de salud y entregamos documentación técnica completa para que operes con autonomía.',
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
  // [PLACEHOLDER] Agrega aquí la ruta local (ej. '/team/benjamin.jpg') cuando tengan fotos reales
  photo?: string
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Benjamín Paicil',
    initials: 'BP',
    role: 'Scrum Master · Seguridad & Panel',
    focus: 'Coordinación ágil, arquitectura de paneles administrativos, endurecimiento de seguridad y despliegue en la nube.',
    accent: 'violet',
  },
  {
    name: 'Miguel Segovia',
    initials: 'MS',
    role: 'Product Owner · Seguridad',
    focus: 'Definición de alcance y prioridades de negocio, modelamiento funcional y revisión de controles de seguridad.',
    accent: 'indigo',
  },
  {
    name: 'Maximiliano López',
    initials: 'ML',
    role: 'Desarrollo Front-End',
    focus: 'Construcción de interfaces web y PWAs responsivas con React, TypeScript y foco en fluidez de uso.',
    accent: 'mint',
  },
  {
    name: 'Javier Figueroa',
    initials: 'JF',
    role: 'Desarrollo Back-End',
    focus: 'Diseño de APIs REST, modelamiento relacional, migraciones y cobertura de pruebas automatizadas.',
    accent: 'coral',
  },
  {
    name: 'Ana Araya',
    initials: 'AA',
    role: 'Diseño UX/UI & QA',
    focus: 'Investigación con usuarios, diseño de experiencia e interfaz y aseguramiento continuo de calidad.',
    accent: 'slate',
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
