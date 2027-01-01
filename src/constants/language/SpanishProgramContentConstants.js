import {
  Dumbbell,
  Apple,
  CalendarCheck,
  ClipboardCheck,
  LineChart,
  PlayCircle,
  Video,
  Sparkles,
  Library,
  HandHeart,
  GraduationCap,
  HeartPulse,
  MessageSquare,
  Zap,
  Target,
} from 'lucide-react'

export const membership = {
  hero: {
    eyebrow: 'Membresía Delux Fit',
    heading: 'Fitness a tu propio ritmo.',
    accent: 'a tu propio ritmo',
    subhead:
      'Programas generales de entrenamiento, biblioteca de ejercicios y educación de fitness, por $14.99 al mes.',
    primaryCta: 'Suscribirme por $14.99 al Mes',
    primaryCtaHref: '#sign-up',
    secondaryCta: 'Comparar programas',
    secondaryCtaHref: '/#programs',
  },
  notPersonalizedCallout:
    'Esta es una membresía de nivel inicial. El contenido es GENERAL y NO está personalizado. Para un programa hecho a tu medida, mira el Coaching Online Personalizado.',
  includesHeading: 'Todo lo que necesitas para entrenar con constancia.',
  includesAccent: 'entrenar con constancia',
  includes: [
    {
      icon: Library,
      title: 'Programas de entrenamiento',
      description:
        'Un catálogo creciente de programas generales que puedes seguir a tu propio ritmo.',
    },
    {
      icon: Dumbbell,
      title: 'Biblioteca de ejercicios',
      description:
        'Una biblioteca de referencia de movimientos para que siempre sepas qué haces y por qué.',
    },
    {
      icon: PlayCircle,
      title: 'Videos de entrenamiento',
      description:
        'Demostraciones en video de cada movimiento para que la técnica quede clara antes de empezar.',
    },
    {
      icon: GraduationCap,
      title: 'Educación fitness',
      description:
        'Lecciones cortas y prácticas que explican el porqué del entrenamiento, no solo el qué.',
    },
    {
      icon: Apple,
      title: 'Guía general de nutrición',
      description:
        'Una guía general de nutrición para construir hábitos sostenibles junto a tu entrenamiento.',
    },
    {
      icon: Zap,
      title: 'Programas de pérdida de grasa',
      description:
        'Entrenamiento estructurado de pérdida de grasa que puedes empezar de inmediato.',
    },
    {
      icon: HeartPulse,
      title: 'Programas de ganancia muscular',
      description:
        'Programas enfocados en hipertrofia para construir tamaño y fuerza con el tiempo.',
    },
    {
      icon: Target,
      title: 'Rutinas de core y abdomen',
      description: 'Rutinas de core y abdomen para completar tu entrenamiento.',
    },
    {
      icon: Sparkles,
      title: 'Contenido nuevo añadido regularmente',
      description: 'La biblioteca crece con el tiempo para que tu entrenamiento siga vigente.',
    },
  ],
  bestFor: {
    heading: '¿Para quién es la membresía Delux Fit?',
    accent: 'la membresía Delux Fit?',
    body: 'Si eres auto-motivada y quieres una biblioteca estructurada para entrenar, la membresía es la forma más económica de entrenar con DeluxFit. Para un programa personalizado, mira Coaching Online. Para sesiones en vivo en tiempo real con Angie, mira la Sesión en Vivo o el Programa de Entrenamiento Personal en Vivo.',
  },
  signupForm: {
    nameLabel: 'Nombre Completo',
    namePlaceholder: 'Tu nombre',
    emailLabel: 'Correo',
    emailPlaceholder: 'tu@ejemplo.com',
    notesLabel: '¿Algo que Angie deba saber?',
    notesPlaceholder: 'Metas, horarios, equipo disponible',
    notesHelper: 'Le llega a Angie junto con tu registro.',
    submitLabel: 'Suscribirme por $14.99 al Mes',
    submittingLabel: 'Iniciando el pago…',
    required: 'Requerido',
    invalidEmail: 'Escribe un correo válido',
    successHeading: 'Ya estás en la lista.',
    successBody:
      'Gracias por registrarte. Angie te enviará tus datos de acceso y la información inicial por correo.',
    errorBody: 'Vuelve a intentarlo en un momento.',
    followUp: 'Angie te escribirá con tus datos de acceso.',
    accountFirstHeading: 'Primero crea tu cuenta.',
    accountFirstBody:
      'La membresía vive en tu portal de clientes, así que tu suscripción tiene que pertenecer a una cuenta. Crea una ahora — toma un momento — y volverás aquí mismo para suscribirte.',
    accountFirstCta: 'Crear Mi Cuenta',
    accountFirstSignIn: '¿Ya tienes una cuenta? Inicia sesión',
  },
  signupSection: {
    id: 'sign-up',
    heading: 'Comienza la membresía por $14.99 al mes.',
    accent: '$14.99 / mes',
    body: 'Suscríbete abajo para iniciar tu membresía de $14.99/mes y desbloquear la biblioteca de contenido general. Cancela cuando quieras.',
  },
}

export const coaching = {
  hero: {
    eyebrow: 'Coaching Online Personalizado',
    heading: 'Coaching hecho para ti.',
    accent: 'para ti',
    subhead:
      'Un plan para tus metas, revisiones mensuales, seguimiento de progreso y mensajería directa con Angie.',
    primaryCta: 'Próximamente',
    primaryCtaHref: '#apply',
    secondaryCta: 'Comparar programas',
    secondaryCtaHref: '/#programs',
  },
  includesHeading: 'Todo lo que necesitas, hecho para ti, ajustado conforme avanzas.',
  includesAccent: 'ajustado conforme avanzas',
  includes: [
    {
      icon: ClipboardCheck,
      title: 'Consulta inicial',
      description:
        'Empezamos con una consulta para entender tus metas, tu historial, tu agenda y tus limitaciones.',
    },
    {
      icon: Dumbbell,
      title: 'Plan de entrenamiento personalizado',
      description:
        'Un programa diseñado específicamente para ti, nunca una plantilla, construido alrededor de tus metas y tu nivel.',
    },
    {
      icon: CalendarCheck,
      title: 'Calendario de entrenamiento personalizado',
      description:
        'Un calendario de entrenamiento estructurado alrededor de tu semana y tu disponibilidad.',
    },
    {
      icon: LineChart,
      title: 'Revisión de progreso mensual',
      description: 'Cada mes revisamos juntas tu progreso para ver qué funciona y qué ajustar.',
    },
    {
      icon: Video,
      title: 'Check-in mensual',
      description:
        'Un check-in agendado al mes para revisar el entrenamiento, resolver dudas y afinar el plan.',
    },
    {
      icon: Target,
      title: 'Seguimiento de progreso',
      description:
        'Lleva el registro de tu progreso dentro de la plataforma para que cada ajuste se base en datos reales.',
    },
    {
      icon: MessageSquare,
      title: 'Mensajería directa dentro de la plataforma',
      description:
        'Escríbele a Angie directamente dentro de Delux Fit, el único canal de comunicación del coaching.',
    },
    {
      icon: Apple,
      title: 'Guía básica de nutrición',
      description:
        'Orientación nutricional general y sostenible para apoyar tu entrenamiento, sin planes de comida.',
    },
    {
      icon: Sparkles,
      title: 'Recomendaciones personalizadas',
      description:
        'Recomendaciones según tus metas, tu progreso y el momento en el que estás del programa.',
    },
  ],
  communication: {
    heading: 'Toda la comunicación ocurre dentro de la plataforma Delux Fit.',
    accent: 'dentro de la plataforma Delux Fit',
    body: 'No hay acceso telefónico personal. Le escribes a Angie directamente por la plataforma y ella responde en hasta 72 horas hábiles.',
    points: [
      'Toda la comunicación ocurre dentro de la plataforma Delux Fit',
      'Sin acceso telefónico personal',
      'Tiempo de respuesta: hasta 72 horas hábiles',
    ],
  },
  bestFor: {
    heading: '¿Para quién es el coaching online?',
    accent: 'el coaching online?',
    body: 'Si quieres un programa hecho específicamente para ti que puedas seguir por tu cuenta, con coaching mensual de Angie, Coaching Online es la opción. Si además quieres coaching en vivo, suma una Sesión en Vivo o el Programa de Entrenamiento Personal en Vivo.',
  },
  applicationSection: {
    id: 'apply',
    heading: 'El coaching vuelve pronto.',
    accent: 'vuelve pronto',
    body: 'El coaching online personalizado está en pausa, así que las aplicaciones están cerradas por ahora.',
  },
  application: {
    submitLabel: 'Enviar Aplicación',
    submittingLabel: 'Enviando…',
    successHeading: 'Aplicación recibida.',
    successBody:
      'Gracias por aplicar. Angie revisará tu aplicación personalmente y te escribirá por correo con los siguientes pasos.',
    errorBody:
      'Algo salió mal al enviar tu aplicación. Inténtalo de nuevo o escríbele directamente desde la página de Contacto.',
    fields: {
      name: { label: 'Nombre Completo', placeholder: 'Tu nombre', required: true },
      email: { label: 'Correo Electrónico', placeholder: 'tu@ejemplo.com', required: true },
      phone: { label: 'Teléfono (Opcional)', placeholder: '(555) 555-5555' },
      age: { label: 'Edad', placeholder: '30', required: true },
      location: { label: 'Ciudad / Ubicación', placeholder: 'Ciudad, Estado' },
      goal: {
        label: 'Meta Principal',
        placeholder: 'Selecciona tu meta principal',
        required: true,
        options: [
          'Pérdida de grasa',
          'Ganancia muscular',
          'Desarrollo de fuerza',
          'Fitness general',
          'Otra',
        ],
      },
      experience: {
        label: 'Experiencia de Entrenamiento',
        placeholder: 'Selecciona tu nivel',
        required: true,
        options: [
          'Principiante total, nunca he entrenado con constancia',
          'Principiante, entreno ocasionalmente',
          'Intermedio, he entrenado con constancia 1+ año',
          'Avanzado, varios años de entrenamiento estructurado',
        ],
      },
      equipment: {
        label: '¿A qué equipo tienes acceso?',
        placeholder: 'Gimnasio completo, mancuernas en casa, solo peso corporal, etc.',
        required: true,
      },
      availability: {
        label: '¿Cuántos días por semana puedes entrenar?',
        required: true,
        options: ['1-2', '3-4', '5-6', '7'],
        unit: 'días por semana',
      },
      notes: {
        label: '¿Algo más que Angie deba saber?',
        placeholder: 'Lesiones, condiciones médicas, restricciones de horario, metas específicas…',
      },
      consent: {
        label:
          'Entiendo que esto es una aplicación, Angie la revisará y me escribirá antes de cobrar.',
        required: true,
      },
    },
  },
}

export const session = {
  hero: {
    eyebrow: 'Sesión de Entrenamiento en Vivo',
    heading: 'Una sesión, antes de comprometerte.',
    accent: 'antes de comprometerte',
    subhead: 'Una sesión privada virtual con Angie, de 45 a 60 minutos, por $75.',
    primaryCta: 'Reservar Sesión',
    primaryCtaHref: '#book',
    secondaryCta: 'Comparar programas',
    secondaryCtaHref: '/#programs',
  },
  perfectForHeading: 'Una sesión privada, construida por completo alrededor de ti.',
  perfectForAccent: 'alrededor de ti',
  perfectFor: [
    { icon: Sparkles, title: 'Probar Delux Fit antes de comprometerte' },
    { icon: GraduationCap, title: 'Aprender la técnica correcta' },
    { icon: ClipboardCheck, title: 'Corrección de técnica' },
    { icon: HandHeart, title: 'Motivación' },
    { icon: MessageSquare, title: 'Preguntas y respuestas' },
    { icon: Dumbbell, title: 'Una experiencia de entrenamiento personalizada' },
  ],
  bookSection: {
    id: 'book',
    heading: 'Elige una fecha y un horario y entrena con Angie en vivo.',
    accent: 'entrena con Angie en vivo',
    body: 'Selecciona abajo una fecha, un horario, tu enfoque de entrenamiento y tu meta. Tu cita se reserva por el calendario y se confirma automáticamente.',
  },
}

export const training = {
  hero: {
    eyebrow: 'Programa de Entrenamiento en Vivo',
    heading: 'Entrenamiento en vivo, lo más cercano a lo presencial.',
    accent: 'a lo presencial',
    subhead: 'Entrenamiento en vivo por Zoom, con Angie presente toda la sesión, a $50 por sesión.',
    primaryCta: 'Empezar',
    primaryCtaHref: '#book',
    secondaryCta: 'Comparar programas',
    secondaryCtaHref: '/#programs',
  },
  includesHeading: 'Coaching en vivo, por Zoom, en tiempo real.',
  includesAccent: 'en tiempo real',
  includes: [
    {
      icon: Video,
      title: 'Coaching en vivo',
      description:
        'Una sesión en tiempo real por Zoom, Angie está presente durante todo el entrenamiento.',
    },
    {
      icon: ClipboardCheck,
      title: 'Correcciones en tiempo real',
      description:
        'Angie observa tu técnica y la corrige sobre la marcha para que cada repetición cuente.',
    },
    {
      icon: HandHeart,
      title: 'Acompañamiento',
      description:
        'Sin saltarte repeticiones ni series a medias, el acompañamiento está en cada sesión.',
    },
    {
      icon: GraduationCap,
      title: 'Guía de ejercicios',
      description:
        'Guía de tempo, señales, intensidad y descansos, todo en vivo mientras entrenas.',
    },
    {
      icon: Dumbbell,
      title: 'Estructura de entrenamiento personalizada',
      description: 'Cada sesión se estructura alrededor de tus metas y del equipo que tienes.',
    },
  ],
  recommendation: {
    heading: 'Recomendado un mínimo de 3 sesiones por semana.',
    accent: '3 sesiones por semana',
    body: 'Para los mejores resultados recomendamos un mínimo de 3 sesiones por semana. Ejemplo: 3 sesiones/semana = $150/semana. Es continuo, la experiencia más cercana al entrenamiento presencial, desde donde estés.',
    perSessionLabel: 'por sesión',
    sessionsPerWeek: 3,
    sessionsLabel: 'sesiones por semana recomendadas',
    weeklyLabel: 'por semana a ese ritmo',
  },
  bookSection: {
    id: 'book',
    heading: 'Elige tus horarios y entrena con Angie en vivo.',
    accent: 'entrena con Angie en vivo',
    body: 'Selecciona abajo una fecha, un horario, tu enfoque de entrenamiento y tu meta. Reserva una sesión o varias en la semana, recomendamos un mínimo de 3 por semana.',
  },
}

export const booking = {
  selectDateLabel: 'Selecciona una Fecha',
  selectTimeLabel: 'Selecciona un Horario',
  trainingFocusLabel: 'Enfoque de Entrenamiento',
  trainingFocusPlaceholder: 'Selecciona un enfoque',
  fitnessGoalLabel: 'Meta de Fitness',
  fitnessGoalPlaceholder: 'Selecciona tu meta',
  nameLabel: 'Nombre Completo',
  namePlaceholder: 'Tu nombre',
  emailLabel: 'Correo Electrónico',
  emailPlaceholder: 'tu@ejemplo.com',
  loadingSlots: 'Cargando horarios disponibles…',
  noSlots: 'No hay horarios disponibles en esta fecha. Prueba otro día.',
  pickDateFirst: 'Elige una fecha para ver los horarios disponibles.',
  slotTaken: 'Ocupado',
  submitLabel: 'Confirmar Reserva',
  submittingLabel: 'Reservando…',
  successHeading: 'Sesión reservada.',
  successBody:
    'Tu sesión está confirmada. Recibirás una confirmación con el enlace seguro de video. Gestiona tus reservas cuando quieras desde el portal de clientes.',
  errorBody:
    'Algo salió mal al reservar tu sesión. Inténtalo de nuevo o escríbenos desde la página de Contacto.',
  slotTakenError:
    'Ese horario lo acaba de reservar otra persona. Por favor elige otro horario disponible.',
  notConfiguredNotice:
    'Esta sesión no pudo reservarse automáticamente. Angie tiene tu selección y confirmará la hora por correo.',
  trainingFocusOptions: [
    'Cuerpo completo',
    'Tren superior',
    'Tren inferior',
    'Core y abdomen',
    'Fuerza',
    'Acondicionamiento / cardio',
    'Técnica',
    'Movilidad',
  ],
  fitnessGoalOptions: [
    'Pérdida de grasa',
    'Ganancia muscular',
    'Desarrollo de fuerza',
    'Fitness general',
    'Otra',
  ],
}

export const programs = {
  heading: 'Elige el nivel de apoyo que encaja.',
  accent: 'nivel de apoyo',
  subhead: 'Cuatro formas de entrenar. Cada precio y cada inclusión está en la tarjeta.',
}
