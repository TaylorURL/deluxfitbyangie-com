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
    eyebrow: 'Delux Fit Membership',
    heading: 'Fitness content, on your own time.',
    accent: 'on your own time',
    subhead:
      'General training programs, an exercise library and fitness education, for $14.99 a month.',
    primaryCta: 'Sign Up for $14.99 a Month',
    primaryCtaHref: '#sign-up',
    secondaryCta: 'Compare Programs',
    secondaryCtaHref: '/#programs',
  },
  notPersonalizedCallout:
    'This is an entry-level membership. The content is GENERAL and NOT personalized. For a program built around your goals, see Personalized Online Coaching.',
  includesHeading: 'Everything you need to train consistently.',
  includesAccent: 'train consistently',
  includes: [
    {
      icon: Library,
      title: 'Workout programs',
      description:
        'A growing catalog of general training programs you can follow at your own pace.',
    },
    {
      icon: Dumbbell,
      title: 'Exercise library',
      description: 'A reference library of movements so you always know what you’re doing and why.',
    },
    {
      icon: PlayCircle,
      title: 'Training videos',
      description: 'Video demonstrations for every movement so the form is clear before you start.',
    },
    {
      icon: GraduationCap,
      title: 'Fitness education',
      description:
        'Short, practical lessons that explain the why behind the training, not just the what.',
    },
    {
      icon: Apple,
      title: 'General nutrition guide',
      description:
        'A general nutrition guide to help you build sustainable habits alongside your training.',
    },
    {
      icon: Zap,
      title: 'Fat loss programs',
      description: 'Structured fat-loss training you can start right away.',
    },
    {
      icon: HeartPulse,
      title: 'Muscle building programs',
      description: 'Hypertrophy-focused programs to build size and strength over time.',
    },
    {
      icon: Target,
      title: 'Core and ab routines',
      description: 'Focused core and ab routines to round out your training.',
    },
    {
      icon: Sparkles,
      title: 'New content added regularly',
      description: 'The library grows over time so your training stays fresh as you progress.',
    },
  ],
  bestFor: {
    heading: 'Who is the Delux Fit membership for?',
    accent: 'membership for?',
    body: 'If you’re self-motivated and want a structured library to train from, the membership is the most affordable way to train with DeluxFit. For a personalized program built around your goals, see Online Coaching. For live, real-time sessions with Angie, see the Single Session or the Live Online Personal Training Program.',
  },
  signupSection: {
    id: 'sign-up',
    heading: 'Start the membership at $14.99 a month.',
    accent: '$14.99 / month',
    body: 'Sign up below to start your $14.99/month membership and unlock the general content library. Cancel anytime.',
  },
  signupForm: {
    nameLabel: 'Full Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    notesLabel: 'Anything Angie should know?',
    notesPlaceholder: 'Goals, schedule, equipment access',
    notesHelper: 'It goes straight to Angie with your sign-up.',
    submitLabel: 'Sign Up for $14.99 a Month',
    submittingLabel: 'Starting checkout…',
    required: 'Required',
    invalidEmail: 'Enter a valid email',
    successHeading: 'You’re on the list.',
    successBody:
      'Thanks for signing up. Angie will send your access details and onboarding info by email.',
    errorBody: 'Please try again in a moment.',
    followUp: 'Angie will follow up with your access details.',
    accountFirstHeading: 'Create your account first.',
    accountFirstBody:
      'The membership lives in your client portal, so your subscription has to belong to an account. Create one now — it takes a moment — and you will come straight back here to subscribe.',
    accountFirstCta: 'Create My Account',
    accountFirstSignIn: 'Already have an account? Sign in',
  },
}

export const coaching = {
  hero: {
    eyebrow: 'Personalized Online Coaching',
    heading: 'Coaching designed around you.',
    accent: 'around you',
    subhead:
      'A plan built for your goals, monthly reviews, progress tracking, and direct messaging with Angie.',
    primaryCta: 'Coming Soon',
    primaryCtaHref: '#apply',
    secondaryCta: 'Compare Programs',
    secondaryCtaHref: '/#programs',
  },
  includesHeading: 'Everything you need, built around you, adjusted as you progress.',
  includesAccent: 'adjusted as you progress',
  includes: [
    {
      icon: ClipboardCheck,
      title: 'Initial consultation',
      description:
        'We start with a consultation to understand your goals, training history, schedule, and any limitations.',
    },
    {
      icon: Dumbbell,
      title: 'Personalized workout plan',
      description:
        'A program designed specifically for you, never a template, built around your goals and fitness level.',
    },
    {
      icon: CalendarCheck,
      title: 'Customized training schedule',
      description: 'A training schedule structured around your week and your availability.',
    },
    {
      icon: LineChart,
      title: 'Monthly progress review',
      description:
        'Each month we review your progress together to see what’s working and what to adjust.',
    },
    {
      icon: Video,
      title: 'Monthly check-in',
      description:
        'One scheduled check-in per month to review training, ask questions, and refine the plan.',
    },
    {
      icon: Target,
      title: 'Progress tracking',
      description:
        'Track your progress inside the platform so every adjustment is based on real data.',
    },
    {
      icon: MessageSquare,
      title: 'Direct messaging through the platform',
      description:
        'Message Angie directly inside Delux Fit, the only channel for coaching communication.',
    },
    {
      icon: Apple,
      title: 'Basic nutrition guidance',
      description:
        'General, sustainable nutrition guidance to support your training, no meal plans.',
    },
    {
      icon: Sparkles,
      title: 'Personalized recommendations',
      description:
        'Recommendations tailored to your goals, your progress, and where you are in the program.',
    },
  ],
  communication: {
    heading: 'All communication happens inside the Delux Fit platform.',
    accent: 'inside the Delux Fit platform',
    body: 'There is no personal phone access. You message Angie directly through the platform, and she responds within up to 72 business hours.',
    points: [
      'All communication happens inside the Delux Fit platform',
      'No personal phone access',
      'Response time: up to 72 business hours',
    ],
  },
  bestFor: {
    heading: 'Who is online coaching for?',
    accent: 'online coaching for?',
    body: 'If you want a program built specifically for you that you can follow on your own time, with monthly coaching from Angie, Online Coaching is the fit. If you also want live, real-time coaching, add a Single Session or the Live Online Personal Training Program.',
  },
  applicationSection: {
    id: 'apply',
    heading: 'Coaching opens again soon.',
    accent: 'again soon',
    body: 'Personalized online coaching is paused, so applications are closed for now.',
  },
  application: {
    submitLabel: 'Submit Application',
    submittingLabel: 'Submitting…',
    successHeading: 'Application received.',
    successBody:
      'Thanks for applying. Angie will review your application personally and follow up by email with next steps.',
    errorBody:
      'Something went wrong submitting your application. Please try again, or email Angie directly from the Contact page.',
    fields: {
      name: { label: 'Full Name', placeholder: 'Your name', required: true },
      email: { label: 'Email', placeholder: 'you@example.com', required: true },
      phone: { label: 'Phone (Optional)', placeholder: '(555) 555-5555' },
      age: { label: 'Age', placeholder: '30', required: true },
      location: { label: 'City / Location', placeholder: 'City, State' },
      goal: {
        label: 'Primary Goal',
        placeholder: 'Select your primary goal',
        required: true,
        options: ['Fat loss', 'Muscle gain', 'Strength development', 'General fitness', 'Other'],
      },
      experience: {
        label: 'Training Experience',
        placeholder: 'Select your experience level',
        required: true,
        options: [
          'Brand new, never trained consistently',
          'Beginner, trained occasionally',
          'Intermediate, trained consistently for 1+ years',
          'Advanced, multiple years of structured training',
        ],
      },
      equipment: {
        label: 'What equipment do you have access to?',
        placeholder: 'Full gym, dumbbells at home, bodyweight only, etc.',
        required: true,
      },
      availability: {
        label: 'How many days per week can you train?',
        required: true,
        options: ['1-2', '3-4', '5-6', '7'],
        unit: 'days a week',
      },
      notes: {
        label: 'Anything else Angie should know?',
        placeholder: 'Injuries, medical conditions, schedule constraints, specific goals…',
      },
      consent: {
        label:
          'I understand this is an application, Angie will review it and follow up before any payment is taken.',
        required: true,
      },
    },
  },
}

export const session = {
  hero: {
    eyebrow: 'Single Live Training Session',
    heading: 'One live session, before you commit.',
    accent: 'before you commit',
    subhead: 'A private virtual session with Angie, 45 to 60 minutes, for $75.',
    primaryCta: 'Book a Session',
    primaryCtaHref: '#book',
    secondaryCta: 'Compare Programs',
    secondaryCtaHref: '/#programs',
  },
  perfectForHeading: 'One private session, built entirely around you.',
  perfectForAccent: 'around you',
  perfectFor: [
    { icon: Sparkles, title: 'Trying Delux Fit before committing' },
    { icon: GraduationCap, title: 'Learning proper technique' },
    { icon: ClipboardCheck, title: 'Form correction' },
    { icon: HandHeart, title: 'Motivation' },
    { icon: MessageSquare, title: 'Q&A' },
    { icon: Dumbbell, title: 'A personalized workout experience' },
  ],
  bookSection: {
    id: 'book',
    heading: 'Pick a date and time and train with Angie live.',
    accent: 'train with Angie live',
    body: 'Select a date, a time, your training focus, and your fitness goal below. Your appointment is booked through the calendar and confirmed automatically.',
  },
}

export const training = {
  hero: {
    eyebrow: 'Live Online Training Program',
    heading: 'Live training, the closest thing to in-person.',
    accent: 'in-person',
    subhead:
      'Ongoing live training over Zoom, with Angie present for the whole session, at $50 a session.',
    primaryCta: 'Get Started',
    primaryCtaHref: '#book',
    secondaryCta: 'Compare Programs',
    secondaryCtaHref: '/#programs',
  },
  includesHeading: 'Live coaching, on Zoom, in real time.',
  includesAccent: 'in real time',
  includes: [
    {
      icon: Video,
      title: 'Live coaching',
      description: 'A real-time session over Zoom, Angie is present for the entire workout.',
    },
    {
      icon: ClipboardCheck,
      title: 'Real-time corrections',
      description: 'Angie watches your form and corrects it as you go, so every rep counts.',
    },
    {
      icon: HandHeart,
      title: 'Accountability',
      description:
        'No skipping reps, no half-effort sets, accountability is built into every session.',
    },
    {
      icon: GraduationCap,
      title: 'Exercise guidance',
      description: 'Guidance on tempo, cues, intensity, and rest, all called live as you train.',
    },
    {
      icon: Dumbbell,
      title: 'Personalized workout structure',
      description: 'Each session is structured around your goals and the equipment you have.',
    },
  ],
  recommendation: {
    heading: 'Recommended minimum 3 sessions per week.',
    accent: '3 sessions per week',
    body: 'For the best results we recommend a minimum of 3 sessions per week. Example: 3 sessions/week = $150/week. This is ongoing, the closest experience to in-person training, from anywhere.',
    perSessionLabel: 'per session',
    sessionsPerWeek: 3,
    sessionsLabel: 'sessions a week recommended',
    weeklyLabel: 'a week at that pace',
  },
  bookSection: {
    id: 'book',
    heading: 'Pick your times and train with Angie live.',
    accent: 'train with Angie live',
    body: 'Select a date, a time, your training focus, and your fitness goal below. Book one session or several across the week, we recommend a minimum of 3 per week.',
  },
}

export const booking = {
  selectDateLabel: 'Select a Date',
  selectTimeLabel: 'Select a Time',
  trainingFocusLabel: 'Training Focus',
  trainingFocusPlaceholder: 'Select a training focus',
  fitnessGoalLabel: 'Fitness Goal',
  fitnessGoalPlaceholder: 'Select your fitness goal',
  nameLabel: 'Full Name',
  namePlaceholder: 'Your name',
  emailLabel: 'Email',
  emailPlaceholder: 'you@example.com',
  loadingSlots: 'Loading available times…',
  noSlots: 'No times available on this date. Try another day.',
  pickDateFirst: 'Pick a date to see available times.',
  slotTaken: 'Taken',
  submitLabel: 'Confirm Booking',
  submittingLabel: 'Booking…',
  successHeading: 'Session booked.',
  successBody:
    'Your session is confirmed. You’ll receive a confirmation with the secure video link. Manage your bookings any time from the client portal.',
  errorBody:
    'Something went wrong booking your session. Please try again, or reach out from the Contact page.',
  slotTakenError: 'That time was just booked by someone else. Please pick another available time.',
  notConfiguredNotice:
    'This session could not be reserved automatically. Angie has your selection and will confirm the time by email.',
  trainingFocusOptions: [
    'Full body',
    'Upper body',
    'Lower body',
    'Core and abs',
    'Strength',
    'Conditioning / cardio',
    'Form & technique',
    'Mobility',
  ],
  fitnessGoalOptions: [
    'Fat loss',
    'Muscle gain',
    'Strength development',
    'General fitness',
    'Other',
  ],
}

export const programs = {
  heading: 'Pick the level of support that fits.',
  accent: 'level of support',
  subhead: 'Four ways to train. Every price and every inclusion is listed on the card.',
}
