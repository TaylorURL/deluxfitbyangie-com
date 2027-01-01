import { ShieldCheck, Users, Repeat } from 'lucide-react'

export const meta = {
  title: 'DeluxFit by Angie: Online Fitness Coaching, Memberships and Live Training',
  description:
    'DeluxFit by Angie offers a $14.99/month fitness membership, $150/month personalized online coaching (coming soon), $75 single live training sessions, and a $50/session live online personal training program with certified personal trainer Angie.',
}

// Routes not listed use `meta`. Keep titles to 30-60 characters and descriptions
// to 120-160, the length a search result shows before cutting off.
export const routes = {
  '/': {
    title: 'DeluxFit by Angie: Online Fitness Coaching',
    description:
      'Memberships and live one-on-one training with certified personal trainer Angie, with personalized online coaching coming soon. Discipline over excuses.',
    breadcrumb: 'Home',
  },
  '/about': {
    title: 'About Angie: Certified Personal Trainer | DeluxFit',
    description:
      'Meet Angie: a certified personal trainer who builds every program around the person. Her story, her credentials, and how she coaches.',
    breadcrumb: 'About',
  },
  '/membership': {
    title: 'Delux Fit Membership: $14.99 a Month',
    description:
      'Workout programs, an exercise library, training videos, and fitness education for $14.99 a month. General content, no coaching required.',
    breadcrumb: 'Membership',
  },
  '/online-coaching': {
    title: 'Personalized Online Coaching: Coming Soon | DeluxFit',
    description:
      'Personalized online coaching with Angie is coming soon: a workout plan, a training schedule, and monthly progress reviews built around your goals.',
    breadcrumb: 'Online Coaching',
  },
  '/single-session': {
    title: 'Single Live Training Session: $75 | DeluxFit',
    description:
      'One private 45 to 60 minute live session with Angie over video. Learn technique, fix your form, and try Delux Fit before you commit.',
    breadcrumb: 'Single Session',
  },
  '/training': {
    title: 'Live Online Personal Training: $50 a Session | DeluxFit',
    description:
      'Ongoing live personal training over Zoom with Angie coaching every rep, at $50 a session. The closest thing to training with her in person.',
    breadcrumb: 'Live Training',
  },
  '/testimonials': {
    title: 'Client Stories and Transformations | DeluxFit by Angie',
    description:
      'Success stories, reviews, and before and after photos from the people who finished a DeluxFit program, in their own words and with permission.',
    breadcrumb: 'Testimonials',
  },
  '/contact': {
    title: 'Contact Angie | DeluxFit by Angie',
    description:
      'Questions about the membership, online coaching, or live training? Send Angie a message and she will get back to you by email personally.',
    breadcrumb: 'Contact',
  },
  '/privacy': {
    title: 'Privacy Policy | DeluxFit by Angie',
    description:
      'What DeluxFit by Angie collects, what it is used for, who else holds it, how long it is kept, and how to have it deleted.',
    breadcrumb: 'Privacy',
  },
  '/terms': {
    title: 'Terms of Service | DeluxFit by Angie',
    description:
      'Billing, cancellation, rescheduling, refunds, and health terms for a DeluxFit membership, coaching, or a live training session.',
    breadcrumb: 'Terms',
  },
  notFound: {
    title: 'Page Not Found | DeluxFit by Angie',
    description:
      'This page does not exist. Head back to the programs to find the membership or live training with Angie.',
    breadcrumb: 'Not Found',
  },
}

export const brand = {
  name: 'DELUXFIT',
  fullName: 'DeluxFit by Angie',
  slogan: 'DISCIPLINE OVER EXCUSES',
  tagline: 'Discipline. Accountability. Education. Personalized coaching.',
  mission:
    'Delux Fit helps clients achieve their fitness goals through discipline, accountability, education, and personalized coaching.',
}

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Membership', href: '/membership' },
  { label: 'Online Coaching', href: '/online-coaching' },
  { label: 'Live Training', href: '/training' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
]

export const header = {
  programs: 'Programs',
  programsPanelLabel: 'The Programs',
  menu: 'Menu',
  primaryCta: 'Coaching Coming Soon',
  primaryCtaHref: '/online-coaching#apply',
  clientLogin: 'Client Login',
  clientLoginAria: 'Client Login Portal',
  admin: 'Admin',
  adminAria: 'Open the admin console',
  openMenu: 'Open Menu',
  closeMenu: 'Close Menu',
  primaryNavLabel: 'Primary',
  mobileNavLabel: 'Mobile',
  mobileDialogLabel: 'Mobile Navigation',
}

export const a11y = {
  skipToContent: 'Skip to Content',
}

export const language = {
  label: 'Language',
  english: 'English',
  spanish: 'Spanish',
  switchToEnglish: 'Switch to English',
  switchToSpanish: 'Switch to Spanish',
}

export const forms = {
  required: 'Required',
  invalidEmail: 'Enter a valid email',
  pickOne: 'Choose an option',
  optional: 'Optional',
  confirm: 'Please confirm to continue',
}

export const notFound = {
  eyebrow: '404',
  heading: 'Page not found.',
  accent: 'not found',
  body: 'The page you’re looking for doesn’t exist. Head back to the home page and try the navigation from there.',
  cta: 'Back to Home',
}

export const gallery = {
  heading: 'Real reps. Real grit.',
  accent: 'grit',
  subhead:
    'Studio portraits and gym sessions from the DeluxFit shoot, the same energy Angie brings to every program.',
}

export const footer = {
  cta: 'Coaching Coming Soon',
  ctaHref: '/online-coaching#apply',
  legalLabel: 'Legal',
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Contact', href: '/contact' },
  ],
  blurb:
    'Discipline over excuses. Fitness memberships, personalized online coaching, and live training with certified personal trainer Angie.',
  navLabel: 'Footer',
  rightsReserved: 'All rights reserved.',
  socials: [],
  smallPrint:
    'Results vary. DeluxFit by Angie provides fitness coaching for educational purposes and is not a substitute for medical advice. Consult your physician before beginning any exercise or nutrition program.',
}

export const icons = {
  shield: ShieldCheck,
  users: Users,
  repeat: Repeat,
}
