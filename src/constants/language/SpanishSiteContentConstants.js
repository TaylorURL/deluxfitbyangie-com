import { ShieldCheck, Users, Repeat } from 'lucide-react'

export const meta = {
  title: 'DeluxFit by Angie: Coaching Online, Membresías y Entrenamiento en Vivo',
  description:
    'DeluxFit by Angie ofrece una membresía de fitness por $14.99/mes, coaching online personalizado por $150/mes (próximamente), sesiones de entrenamiento en vivo por $75 y un programa de entrenamiento personal en vivo por $50/sesión con la entrenadora personal certificada Angie.',
}

/* Page titles and descriptions per route; see the English file for the length limits. */
export const routes = {
  '/': {
    title: 'DeluxFit by Angie: Coaching de Fitness Online',
    description:
      'Membresías y entrenamiento en vivo uno a uno con la entrenadora certificada Angie, con coaching online personalizado próximamente. Disciplina sobre excusas.',
    breadcrumb: 'Inicio',
  },
  '/about': {
    title: 'Sobre Angie: Entrenadora Personal Certificada | DeluxFit',
    description:
      'Conoce a Angie: entrenadora personal certificada que construye cada programa alrededor de la persona. Su historia, sus credenciales y su método.',
    breadcrumb: 'Sobre Angie',
  },
  '/membership': {
    title: 'Membresía Delux Fit: $14.99 al Mes',
    description:
      'Programas de entrenamiento, biblioteca de ejercicios, videos y educación fitness por $14.99 al mes. Contenido general, sin coaching personalizado.',
    breadcrumb: 'Membresía',
  },
  '/online-coaching': {
    title: 'Coaching Online Personalizado: Próximamente | DeluxFit',
    description:
      'El coaching online personalizado con Angie llega pronto: un plan de entrenamiento, un calendario y revisiones mensuales hechos para tus metas.',
    breadcrumb: 'Coaching Online',
  },
  '/single-session': {
    title: 'Sesión de Entrenamiento en Vivo: $75 | DeluxFit',
    description:
      'Una sesión privada en vivo de 45 a 60 minutos con Angie por video. Aprende la técnica, corrige tu forma y prueba Delux Fit antes de comprometerte.',
    breadcrumb: 'Sesión Única',
  },
  '/training': {
    title: 'Entrenamiento Personal en Vivo: $50 por Sesión | DeluxFit',
    description:
      'Entrenamiento personal en vivo y continuo por Zoom con Angie guiando cada repetición, a $50 por sesión. Lo más cercano a entrenar en persona.',
    breadcrumb: 'Entrenamiento en Vivo',
  },
  '/testimonials': {
    title: 'Historias y Transformaciones de Clientes | DeluxFit',
    description:
      'Historias de éxito, reseñas y fotos de antes y después de quienes terminaron un programa DeluxFit, en sus propias palabras y con su permiso.',
    breadcrumb: 'Testimonios',
  },
  '/contact': {
    title: 'Contactar a Angie | DeluxFit by Angie',
    description:
      '¿Preguntas sobre la membresía, el coaching online o el entrenamiento en vivo? Envía un mensaje y Angie te responderá por correo personalmente.',
    breadcrumb: 'Contacto',
  },
  '/privacy': {
    title: 'Política de Privacidad | DeluxFit by Angie',
    description:
      'Qué recoge DeluxFit by Angie, para qué se usa, quién más lo guarda, cuánto tiempo se conserva y cómo pedir que se borre.',
    breadcrumb: 'Privacidad',
  },
  '/terms': {
    title: 'Términos del Servicio | DeluxFit by Angie',
    description:
      'Facturación, cancelación, cambios de fecha, reembolsos y términos de salud de la membresía, el coaching y las sesiones en vivo.',
    breadcrumb: 'Términos',
  },
  notFound: {
    title: 'Página No Encontrada | DeluxFit by Angie',
    description:
      'Esta página no existe. Vuelve a los programas para encontrar la membresía o el entrenamiento en vivo con Angie.',
    breadcrumb: 'No Encontrada',
  },
}

export const brand = {
  name: 'DELUXFIT',
  fullName: 'DeluxFit by Angie',
  slogan: 'DISCIPLINA SOBRE EXCUSAS',
  tagline: 'Disciplina. Acompañamiento. Educación. Coaching personalizado.',
  mission:
    'Delux Fit ayuda a sus clientes a alcanzar sus metas de fitness a través de disciplina, acompañamiento, educación y coaching personalizado.',
}

export const nav = [
  { label: 'Inicio', href: '/' },
  { label: 'Sobre Angie', href: '/about' },
  { label: 'Membresía', href: '/membership' },
  { label: 'Coaching Online', href: '/online-coaching' },
  { label: 'Entrenamiento en Vivo', href: '/training' },
  { label: 'Testimonios', href: '/testimonials' },
  { label: 'Contacto', href: '/contact' },
]

export const header = {
  programs: 'Programas',
  programsPanelLabel: 'Los Programas',
  menu: 'Menú',
  primaryCta: 'Coaching Próximamente',
  primaryCtaHref: '/online-coaching#apply',
  clientLogin: 'Acceso Clientes',
  clientLoginAria: 'Portal de Acceso para Clientes',
  admin: 'Admin',
  adminAria: 'Abrir el panel de administración',
  openMenu: 'Abrir Menú',
  closeMenu: 'Cerrar Menú',
  primaryNavLabel: 'Principal',
  mobileNavLabel: 'Móvil',
  mobileDialogLabel: 'Navegación Móvil',
}

export const a11y = {
  skipToContent: 'Saltar al Contenido',
}

export const language = {
  label: 'Idioma',
  english: 'Inglés',
  spanish: 'Español',
  switchToEnglish: 'Cambiar a inglés',
  switchToSpanish: 'Cambiar a español',
}

export const forms = {
  required: 'Requerido',
  invalidEmail: 'Escribe un correo válido',
  pickOne: 'Elige una opción',
  optional: 'Opcional',
  confirm: 'Confirma para continuar',
}

export const notFound = {
  eyebrow: '404',
  heading: 'Página no encontrada.',
  accent: 'no encontrada',
  body: 'La página que buscas no existe. Vuelve al inicio y usa la navegación desde ahí.',
  cta: 'Volver al Inicio',
}

export const gallery = {
  heading: 'Repeticiones reales. Garra real.',
  accent: 'Garra real',
  subhead:
    'Retratos de estudio y sesiones de gimnasio del rodaje de DeluxFit, la misma energía que Angie lleva a cada programa.',
}

export const footer = {
  cta: 'Coaching Próximamente',
  ctaHref: '/online-coaching#apply',
  legalLabel: 'Legal',
  legal: [
    { label: 'Política de Privacidad', href: '/privacy' },
    { label: 'Términos del Servicio', href: '/terms' },
    { label: 'Contacto', href: '/contact' },
  ],
  blurb:
    'Disciplina sobre excusas. Membresías de fitness, coaching online personalizado y entrenamiento en vivo con la entrenadora personal certificada Angie.',
  navLabel: 'Pie de página',
  rightsReserved: 'Todos los derechos reservados.',
  socials: [],
  smallPrint:
    'Los resultados varían. DeluxFit by Angie ofrece coaching de fitness con fines educativos y no sustituye el consejo médico. Consulta a tu médico antes de iniciar cualquier programa de ejercicio o nutrición.',
}

export const icons = {
  shield: ShieldCheck,
  users: Users,
  repeat: Repeat,
}
