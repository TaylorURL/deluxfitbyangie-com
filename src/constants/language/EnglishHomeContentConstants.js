import { Dumbbell, HandHeart, HeartPulse } from 'lucide-react'

export const home = {
  hero: {
    badge: 'Online coaching coming soon',
    headline: ['Discipline over', 'excuses.'],
    subhead:
      'Memberships and live 1-on-1 training with certified personal trainer Angie, with personalized online coaching coming soon.',
    primaryCta: 'See the Programs',
    primaryCtaHref: '#programs',
    secondaryCta: 'Coaching Coming Soon',
    secondaryCtaHref: '/online-coaching#apply',
    imageAlt: 'Angie holding a dumbbell at each shoulder in a studio portrait',
    facts: [
      { value: '4', label: 'Programs' },
      { value: '$14.99', label: 'A month to start' },
      { value: '1-on-1', label: 'Live over video' },
    ],
  },

  marquee: [
    'Personalized programming',
    'Live 1-on-1 coaching',
    'Strength, fat loss, muscle gain',
    'Coaching from a certified trainer',
    'Home or gym',
  ],

  intro: {
    eyebrow: 'Meet Angie',
    heading: 'A coach who builds the program around the person, not the other way around.',
    accent: 'around the person',
    body: [
      'I’m Angie, a certified personal trainer helping people get stronger, more confident, and more consistent through discipline, accountability, education, and coaching that actually fits their life.',
      'Whether you want general membership content, a fully personalized program, or live sessions on video with me, every option below is delivered directly by me, no templates, no resold programs, no guesswork.',
    ],
    ctaLabel: 'Read My Story',
    ctaHref: '/about',
    imageAlt: 'Angie seated with both hands on a kettlebell in a studio portrait',
  },

  transformationCallout: {
    eyebrow: 'What it’s built on',
    heading: 'Discipline, accountability, education, built for real life.',
    accent: 'real life',
    body: 'Every DeluxFit program rests on the same three things, whichever level of support you pick.',
    pillars: [
      {
        icon: Dumbbell,
        title: 'Real Training',
        description:
          'Programming designed around your goals (fat loss, muscle gain, strength, or general fitness), not a one-size-fits-all template.',
      },
      {
        icon: HeartPulse,
        title: 'Real Guidance',
        description:
          'Basic nutrition guidance, fitness education, and form-focused coaching so the work you put in actually moves you forward.',
      },
      {
        icon: HandHeart,
        title: 'Real Accountability',
        description:
          'Direct access to me through the platform, monthly check-ins on coaching, live coaching on training sessions, no excuses.',
      },
    ],
    ctaLabel: 'See Client Stories',
    ctaHref: '/testimonials',
  },

  closing: {
    heading: 'Pick the program that fits where you are.',
    accent: 'fits where you are',
    subhead: 'Sign up for the membership or book a live training session, and we’ll go from there.',
    primaryCta: 'Coaching Coming Soon',
    primaryCtaHref: '/online-coaching#apply',
    secondaryCta: 'Book a Session',
    secondaryCtaHref: '/single-session#book',
  },
}
