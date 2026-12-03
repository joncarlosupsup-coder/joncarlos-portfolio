import { Briefcase, SealCheck, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  firstName: string
  handle: string
  role: string
  avatarSrc: string
  verifiedLabel: string
  email: string
  location: string
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Jon Carlos Supsup',
  firstName: 'Jon Carlos',
  handle: '@joncarlosupsup',
  role: 'Performance Creative & Growth Operator',
  avatarSrc: '/avatar.svg',
  verifiedLabel: 'Portfolio owner',
  email: 'joncarlosupsup@gmail.com',
  location: 'Philippines · GMT+8',
  stats: [
    { value: '15.9x', label: 'Best ROAS', Icon: Briefcase },
    { value: '8.74x', label: 'DTC peak ROAS', Icon: SealCheck },
    { value: '35', label: 'vehicles sold', Icon: Clock },
  ],
  displayName: { line1: 'Creative that performs.', line2: 'Growth backed by data.' },
  hero: {
    body: 'I combine creative strategy, Meta Ads, AI-assisted production, and performance analysis to build ads and content designed to drive measurable growth.',
    portraitSrc: '/avatar.svg',
    portraitAlt: 'Jon Carlos Supsup',
  },
  socials: [],
}
