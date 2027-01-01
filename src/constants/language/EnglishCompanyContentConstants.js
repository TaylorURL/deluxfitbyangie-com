import { ClipboardCheck, HandHeart, GraduationCap } from 'lucide-react'

export const about = {
  hero: {
    eyebrow: 'About Angie',
    heading: 'The coach I always wanted.',
    accent: 'always wanted',
    subhead:
      'I am Angie, a certified personal trainer. I built DeluxFit to coach people the way I wished someone had coached me.',
    imageAlt: 'Angie seated on a white block in a studio portrait',
  },
  mission: {
    heading: 'Discipline over excuses.',
    accent: 'over excuses',
    body: 'Delux Fit helps clients achieve their fitness goals through discipline, accountability, education, and personalized coaching.',
  },
  story: {
    heading: 'Training changed more than my body.',
    accent: 'more than my body',
    paragraphs: [
      'Fitness came into my life because I wanted to make a real change in myself, both physically and mentally. Very quickly, it became much more than that.',
      'At the time, I was going through one of the most difficult periods of my life. My youngest son was born with special medical conditions, and around the same time I received the news that my father had cancer.',
      'Training became the small part of my day I could dedicate completely to myself. It gave me a space to disconnect from the stress, the fear, and the responsibilities of everyday life and focus on becoming stronger, not only physically, but mentally and emotionally.',
      'Through fitness, I discovered what I was capable of when I practiced discipline, consistency, and commitment. I fell in love with the process because training was not simply changing my body; it was changing the way I faced the difficult moments in my life. That experience is a big part of why I became a coach.',
      'Today, I want other women to understand that fitness can be about so much more than looking good. It can become a space to take care of yourself, regain confidence, build discipline, feel stronger, and discover what you are capable of.',
      'My goal is to help women create physical changes they are proud of while also developing strength and confidence that carry into every other area of their lives.',
    ],
  },
  credentials: {
    eyebrow: 'Certifications & experience',
    heading: 'Trained to coach, certified to lead.',
    accent: 'certified to lead',
    items: [
      'Certified Personal Trainer',
      'Continuing education in strength and conditioning',
      'Years of experience coaching online and in person',
      'Experience programming for fat loss, muscle gain, strength, and general fitness',
    ],
  },
  philosophy: {
    heading: 'Personalized, professional, sustainable.',
    accent: 'sustainable',
    pillars: [
      {
        icon: ClipboardCheck,
        title: 'Built for you',
        description:
          'Every personalized program is shaped around your goals, fitness level, lifestyle, and experience, never a generic plan lifted off a shelf.',
      },
      {
        icon: GraduationCap,
        title: 'Coaching, not guesswork',
        description:
          'You get the training plan AND the explanation, why the lifts, why the structure, why the progression. The goal is to leave you smarter and more independent every month.',
      },
      {
        icon: HandHeart,
        title: 'Honest, sustainable progress',
        description:
          'No crash promises, no meal plans, no unrealistic check-in cadence. Basic nutrition guidance, real training, and a structure you can actually maintain.',
      },
    ],
  },
  cta: {
    heading: 'Ready to train together?',
    accent: 'train together',
    subhead: 'Browse the membership or book a live online session.',
    primary: { label: 'See the Programs', href: '/#programs' },
    secondary: { label: 'Contact Angie', href: '/contact' },
  },
}

export const testimonials = {
  hero: {
    eyebrow: 'Client stories',
    heading: 'Real clients, real progress.',
    accent: 'real progress',
    subhead:
      'Stories are published here as clients finish their programs, in their own words and with their permission.',
  },
  marquee: ['Real results', 'Real grit', 'Discipline over excuses', 'Earned, not claimed'],
  storiesNote:
    'Every quote on this page belongs to a client who finished a program. Nothing here is written on their behalf.',
  transformationsHeading: 'Transformations.',
  transformationsAccent: 'Transformations',
  transformations: [
    {
      focus: 'Full Body Recomposition & Muscle Development',
      duration: '1 Year',
      photos: [
        {
          src: '/brand/transformation-3.webp',
          alt: 'Before and after: front view, flexing, with more definition in the arms, waist and legs',
        },
        {
          src: '/brand/transformation-4.webp',
          alt: 'Before and after: back view, flexing, with a more defined back, glutes and legs',
        },
        {
          src: '/brand/transformation-5.webp',
          alt: 'Before and after: side view, with a flatter midsection and fuller glutes',
        },
      ],
    },
    {
      focus: 'Body Recomposition & Glute Development',
      duration: '3 Months',
      photos: [
        {
          src: '/brand/transformation-6.webp',
          alt: 'Before and after: side view, with a tighter waist and more shape in the glutes and legs',
        },
        {
          src: '/brand/transformation-7.webp',
          alt: 'Before and after: front view, flexing, with a leaner waist and more defined arms and legs',
        },
      ],
    },
    {
      focus: 'Fat Loss & Body Recomposition',
      duration: '3 Months',
      photos: [
        {
          src: '/brand/transformation-2.webp',
          alt: 'Before and after: side view in training clothes, with a firmer, more toned figure',
        },
      ],
    },
    {
      focus: 'Weight Loss & Body Transformation',
      duration: '8 Months',
      photos: [
        {
          src: '/brand/transformation-1.webp',
          alt: 'Before and after: at the beach, then standing beside a car, visibly slimmer',
        },
      ],
    },
  ],
  storiesHeading: 'What clients say.',
  storiesAccent: 'clients say',
  storiesEmpty: {
    heading: 'The first stories are still being earned.',
    body: 'Angie publishes a client’s story once they finish their program, in their own words and with their permission. Start a program and yours can be one of them.',
    ctaLabel: 'Coaching Coming Soon',
    ctaHref: '/online-coaching#apply',
  },
  cta: {
    heading: 'Want to be one of the real stories?',
    accent: 'real stories',
    subhead:
      'Pick a program and start. Your transformation can be the next one we feature here, with your permission.',
    primary: { label: 'Coaching Coming Soon', href: '/online-coaching#apply' },
    secondary: { label: 'Book a Session', href: '/single-session#book' },
  },
}

export const contact = {
  hero: {
    eyebrow: 'Contact',
    heading: 'Get in touch with Angie.',
    accent: 'with Angie',
    subhead:
      'Questions about the membership, coaching or live training? Send a message and Angie answers it personally.',
  },
  formHeading: 'Tell Angie what you’d like to talk about.',
  formAccent: 'talk about',
  socialHeading: 'Social',
  socialBody:
    'Angie posts coaching tips, workouts, and behind-the-scenes content across these channels.',
  directNote:
    'Looking to sign up or book a 1-on-1 session? The fastest path is directly through the matching service page. Those forms route straight to Angie.',
  form: {
    submitLabel: 'Send Message',
    submittingLabel: 'Sending…',
    successHeading: 'Message sent.',
    successBody:
      'Thanks for reaching out, Angie will get back to you by email as soon as possible.',
    errorBody: 'Something went wrong sending your message. Please try again in a moment.',
    fields: {
      name: { label: 'Your Name', placeholder: 'Your name', required: true },
      email: { label: 'Email', placeholder: 'you@example.com', required: true },
      topic: {
        label: 'What is this about?',
        placeholder: 'Pick a topic',
        required: true,
        options: [
          'Membership question',
          'Online coaching question',
          'Single live session question',
          'Live training program question',
          'Press / collaborations',
          'Something else',
        ],
      },
      message: {
        label: 'Message',
        placeholder: 'Tell Angie what you’d like to talk about…',
        required: true,
      },
    },
  },
}
