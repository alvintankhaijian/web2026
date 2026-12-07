import content from '../../content.json'

// Shared semantic types derived from the official content.json (v2.1)

export interface KeyFact {
  value: string
  label: string
}

export interface Cta {
  label: string
  href: string
}

export interface Milestone {
  year: number
  title: string
  body: string
  image_prompt: string
}

export interface Commitment {
  title: string
  body: string
  icon_hint: string
}

export interface Value {
  name: string
  meaning: string
}

export interface CommitteeMember {
  name: string
  role: string
  hometown: string
  uk_base: string
  bio: string
  quote: string
  avatar_prompt: string
}

export interface Highlight {
  title: string
  body: string
  icon_hint: string
}

export interface ProgrammeItem {
  time: string
  title: string
}

export interface ProgrammeDay {
  day: string
  items: ProgrammeItem[]
}

export interface Ticket {
  type: string
  price: string
}

export interface Testimonial {
  quote: string
  name: string
  context: string
}

export interface GetInvolvedItem {
  title: string
  body: string
}

export const about = content.about
export const history = content.history
export const visionMission = content.vision_mission
export const committee = content.committee
export const flagshipEvent = content.flagship_event
export const optionalExtras = content.optional_extras
export const contact = content.contact
export const footer = content.footer

export const heroCtas: Cta[] = [
  { ...about.hero_cta_primary, href: '#/tickets' },
  { ...about.hero_cta_secondary, href: '#/get-involved' },
]
export const festivalCtas: Cta[] = flagshipEvent.ctas.map((cta) => ({
  ...cta,
  href: cta.href === '#volunteer' || cta.href === '#stalls' ? '#/get-involved' : '#/tickets',
}))
