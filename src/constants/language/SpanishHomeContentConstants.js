import { Dumbbell, HandHeart, HeartPulse } from 'lucide-react'

export const home = {
  hero: {
    badge: 'Coaching online próximamente',
    headline: ['Disciplina sobre', 'excusas.'],
    subhead:
      'Membresías y entrenamiento 1 a 1 en vivo con la entrenadora personal certificada Angie, con coaching online personalizado próximamente.',
    primaryCta: 'Ver los Programas',
    primaryCtaHref: '#programs',
    secondaryCta: 'Coaching Próximamente',
    secondaryCtaHref: '/online-coaching#apply',
    imageAlt: 'Angie con una mancuerna en cada hombro en un retrato de estudio',
    facts: [
      { value: '4', label: 'Programas' },
      { value: '$14.99', label: 'Al mes para empezar' },
      { value: '1 a 1', label: 'En vivo por video' },
    ],
  },

  marquee: [
    'Programación personalizada',
    'Entrenamiento 1 a 1 en vivo',
    'Fuerza, pérdida de grasa, ganancia muscular',
    'Entrenamiento con una entrenadora certificada',
    'En casa o en el gimnasio',
  ],

  intro: {
    eyebrow: 'Conoce a Angie',
    heading: 'Una coach que construye el programa alrededor de la persona, no al revés.',
    accent: 'alrededor de la persona',
    body: [
      'Soy Angie, entrenadora personal certificada. Ayudo a personas a volverse más fuertes, más constantes y más seguras con disciplina, acompañamiento, educación y un coaching que se adapta a su vida real.',
      'Ya sea que quieras contenido de membresía general, un programa totalmente personalizado o sesiones en vivo por video conmigo, todo lo que ofrezco lo entrego directamente yo, sin plantillas, sin programas reciclados, sin adivinanzas.',
    ],
    ctaLabel: 'Lee Mi Historia',
    ctaHref: '/about',
    imageAlt: 'Angie sentada con las dos manos sobre una pesa rusa en un retrato de estudio',
  },

  transformationCallout: {
    eyebrow: 'Sobre qué se construye',
    heading: 'Disciplina, acompañamiento, educación, hecho para la vida real.',
    accent: 'vida real',
    body: 'Cada programa DeluxFit se apoya en las mismas tres cosas, sea cual sea el nivel de acompañamiento que elijas.',
    pillars: [
      {
        icon: Dumbbell,
        title: 'Entrenamiento real',
        description:
          'Programación diseñada según tu meta (pérdida de grasa, ganancia muscular, fuerza o fitness general), no una plantilla genérica.',
      },
      {
        icon: HeartPulse,
        title: 'Guía real',
        description:
          'Guía básica de nutrición, educación fitness y coaching enfocado en técnica para que el esfuerzo que pones realmente te haga avanzar.',
      },
      {
        icon: HandHeart,
        title: 'Acompañamiento real',
        description:
          'Acceso directo a mí dentro de la plataforma, check-ins mensuales en coaching, coaching en vivo en las sesiones, sin excusas.',
      },
    ],
    ctaLabel: 'Ver Historias',
    ctaHref: '/testimonials',
  },

  closing: {
    heading: 'Elige el programa que encaja contigo.',
    accent: 'encaja contigo',
    subhead:
      'Suscríbete a la membresía o reserva una sesión de entrenamiento en vivo, y arrancamos desde ahí.',
    primaryCta: 'Coaching Próximamente',
    primaryCtaHref: '/online-coaching#apply',
    secondaryCta: 'Reservar Sesión',
    secondaryCtaHref: '/single-session#book',
  },
}
