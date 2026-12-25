import { ClipboardCheck, HandHeart, GraduationCap } from 'lucide-react'

export const about = {
  hero: {
    eyebrow: 'Sobre Angie',
    heading: 'La entrenadora que siempre quise.',
    accent: 'siempre quise',
    subhead:
      'Soy Angie, entrenadora personal certificada. Construí DeluxFit para entrenar a las personas como me habría gustado que me entrenaran a mí.',
    imageAlt: 'Angie acompañando a una clienta en una serie de prensa de piernas',
  },
  mission: {
    heading: 'Disciplina sobre excusas.',
    accent: 'sobre excusas',
    body: 'Delux Fit ayuda a sus clientes a alcanzar sus metas de fitness a través de disciplina, acompañamiento, educación y coaching personalizado.',
  },
  story: {
    heading: 'Entrenar cambió mucho más que mi cuerpo.',
    accent: 'mucho más que mi cuerpo',
    paragraphs: [
      'El fitness llegó a mi vida porque quería hacer un cambio real en mí, tanto físico como mental. Muy pronto se convirtió en mucho más que eso.',
      'En ese momento estaba atravesando una de las etapas más difíciles de mi vida. Mi hijo menor nació con condiciones médicas especiales, y casi al mismo tiempo recibí la noticia de que mi papá tenía cáncer.',
      'Entrenar se volvió la pequeña parte del día que podía dedicarme por completo a mí. Me dio un espacio para desconectarme del estrés, del miedo y de las responsabilidades de la vida diaria, y enfocarme en hacerme más fuerte, no solo físicamente, sino también mental y emocionalmente.',
      'A través del fitness descubrí de lo que era capaz cuando practicaba disciplina, constancia y compromiso. Me enamoré del proceso porque entrenar no estaba cambiando solamente mi cuerpo; estaba cambiando la forma en que enfrentaba los momentos difíciles de mi vida. Esa experiencia es gran parte de la razón por la que me convertí en coach.',
      'Hoy quiero que otras mujeres entiendan que el fitness puede ser mucho más que verse bien. Puede convertirse en un espacio para cuidarte, recuperar tu confianza, construir disciplina, sentirte más fuerte y descubrir de lo que eres capaz.',
      'Mi meta es ayudar a las mujeres a lograr cambios físicos de los que se sientan orgullosas, mientras desarrollan una fuerza y una confianza que las acompañan en todas las demás áreas de su vida.',
    ],
  },
  credentials: {
    eyebrow: 'Certificaciones y experiencia',
    heading: 'Formada para entrenar, certificada para liderar.',
    accent: 'certificada para liderar',
    items: [
      'Entrenadora Personal Certificada',
      'Educación continua en fuerza y acondicionamiento',
      'Años de experiencia entrenando online y de manera presencial',
      'Experiencia programando para pérdida de grasa, ganancia muscular, fuerza y fitness general',
    ],
  },
  philosophy: {
    heading: 'Personalizado, profesional, sostenible.',
    accent: 'sostenible',
    pillars: [
      {
        icon: ClipboardCheck,
        title: 'Hecho para ti',
        description:
          'Cada programa personalizado se forma alrededor de tus metas, tu nivel, tu estilo de vida y tu experiencia, nunca un plan genérico sacado de una plantilla.',
      },
      {
        icon: GraduationCap,
        title: 'Coaching, no adivinanza',
        description:
          'Recibes el plan Y la explicación, por qué esos ejercicios, esa estructura, esa progresión. La meta es que cada mes salgas más informada e independiente.',
      },
      {
        icon: HandHeart,
        title: 'Progreso honesto y sostenible',
        description:
          'Sin promesas exageradas, sin planes de comida, sin un ritmo de check-ins irreal. Guía básica de nutrición, entrenamiento real y una estructura que realmente puedes mantener.',
      },
    ],
  },
  cta: {
    heading: '¿Lista para entrenar juntas?',
    accent: 'entrenar juntas',
    subhead: 'Explora la membresía o reserva una sesión en vivo online.',
    primary: { label: 'Ver los Programas', href: '/#programs' },
    secondary: { label: 'Contactar a Angie', href: '/contact' },
  },
}

export const testimonials = {
  hero: {
    eyebrow: 'Historias de clientes',
    heading: 'Clientes reales, progreso real.',
    accent: 'progreso real',
    subhead:
      'Las historias se publican aquí cuando las clientas terminan su programa, en sus palabras y con su permiso.',
  },
  marquee: ['Resultados reales', 'Constancia real', 'Disciplina sobre excusas', 'Ganado, no dicho'],
  storiesNote:
    'Cada cita de esta página pertenece a una clienta que terminó su programa. Nada de lo que aparece aquí se escribió en su nombre.',
  transformationsHeading: 'Transformaciones.',
  transformationsAccent: 'Transformaciones',
  transformations: [
    {
      focus: 'Recomposición corporal completa y desarrollo muscular',
      duration: '1 año',
      photos: [
        {
          src: '/brand/transformation-3.webp',
          alt: 'Antes y después: vista frontal, flexionando, con más definición en brazos, cintura y piernas',
        },
        {
          src: '/brand/transformation-4.webp',
          alt: 'Antes y después: vista de espalda, flexionando, con espalda, glúteos y piernas más definidos',
        },
        {
          src: '/brand/transformation-5.webp',
          alt: 'Antes y después: vista lateral, con el abdomen más plano y los glúteos más llenos',
        },
      ],
    },
    {
      focus: 'Recomposición corporal y desarrollo de glúteos',
      duration: '3 meses',
      photos: [
        {
          src: '/brand/transformation-6.webp',
          alt: 'Antes y después: vista lateral, con la cintura más estrecha y más forma en glúteos y piernas',
        },
        {
          src: '/brand/transformation-7.webp',
          alt: 'Antes y después: vista frontal, flexionando, con la cintura más delgada y brazos y piernas más definidos',
        },
      ],
    },
    {
      focus: 'Pérdida de grasa y recomposición corporal',
      duration: '3 meses',
      photos: [
        {
          src: '/brand/transformation-2.webp',
          alt: 'Antes y después: vista lateral en ropa de entrenamiento, con una figura más firme y tonificada',
        },
      ],
    },
    {
      focus: 'Pérdida de peso y transformación corporal',
      duration: '8 meses',
      photos: [
        {
          src: '/brand/transformation-1.webp',
          alt: 'Antes y después: en la playa y luego junto a un auto, visiblemente más delgada',
        },
      ],
    },
  ],
  storiesHeading: 'Lo que dicen las clientas.',
  storiesAccent: 'dicen las clientas',
  storiesEmpty: {
    heading: 'Las primeras historias todavía se están ganando.',
    body: 'Angie publica la historia de una clienta cuando termina su programa, en sus propias palabras y con su permiso. Empieza un programa y la tuya puede ser una de ellas.',
    ctaLabel: 'Coaching Próximamente',
    ctaHref: '/online-coaching#apply',
  },
  cta: {
    heading: '¿Quieres ser una de las historias reales?',
    accent: 'historias reales',
    subhead:
      'Elige un programa y empieza. Tu transformación puede ser la siguiente que destaquemos aquí, con tu permiso.',
    primary: { label: 'Coaching Próximamente', href: '/online-coaching#apply' },
    secondary: { label: 'Reservar Sesión', href: '/single-session#book' },
  },
}

export const contact = {
  hero: {
    eyebrow: 'Contacto',
    heading: 'Ponte en contacto con Angie.',
    accent: 'con Angie',
    subhead:
      '¿Dudas sobre la membresía, el coaching o el entrenamiento en vivo? Escribe y Angie te responde personalmente.',
  },
  formHeading: 'Cuéntale a Angie de qué quieres hablar.',
  formAccent: 'de qué quieres hablar',
  socialHeading: 'Redes sociales',
  socialBody:
    'Angie publica consejos de entrenamiento, rutinas y contenido detrás de cámaras en estos canales.',
  directNote:
    '¿Quieres registrarte o reservar una sesión 1 a 1? El camino más rápido es la página del servicio que te interesa. Esos formularios llegan directo a Angie.',
  form: {
    submitLabel: 'Enviar Mensaje',
    submittingLabel: 'Enviando…',
    successHeading: 'Mensaje enviado.',
    successBody: 'Gracias por escribir, Angie te contestará por correo en cuanto pueda.',
    errorBody: 'Algo salió mal al enviar tu mensaje. Inténtalo de nuevo en un momento.',
    fields: {
      name: { label: 'Tu Nombre', placeholder: 'Tu nombre', required: true },
      email: { label: 'Correo Electrónico', placeholder: 'tu@ejemplo.com', required: true },
      topic: {
        label: '¿De qué se trata?',
        placeholder: 'Elige un tema',
        required: true,
        options: [
          'Pregunta de membresía',
          'Pregunta de coaching online',
          'Pregunta de sesión en vivo',
          'Pregunta del programa de entrenamiento en vivo',
          'Prensa / colaboraciones',
          'Otra cosa',
        ],
      },
      message: {
        label: 'Mensaje',
        placeholder: 'Cuéntale a Angie de qué quieres hablar…',
        required: true,
      },
    },
  },
}
