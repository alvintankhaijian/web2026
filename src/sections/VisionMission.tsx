import { Link2, HandHeart, Wind, Sprout } from 'lucide-react'
import { visionMission } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const COMMITMENT_ICONS = {
  link: Link2,
  heart: HandHeart,
  kite: Wind,
  seedling: Sprout,
} as const

function commitmentIcon(hint: string) {
  const hintLower = hint.toLowerCase()
  if (hintLower.includes('link') || hintLower.includes('network')) return COMMITMENT_ICONS.link
  if (hintLower.includes('heart') || hintLower.includes('hand')) return COMMITMENT_ICONS.heart
  if (hintLower.includes('kite') || hintLower.includes('lantern')) return COMMITMENT_ICONS.kite
  return COMMITMENT_ICONS.seedling
}

export function VisionMission() {
  return (
    <section id="vision-mission" className="bg-off-white py-20 text-navy sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Vision & mission" title="What we stand for" dark />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl bg-navy p-8 text-off-white shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-widest text-gold">Our vision</p>
              <p className="mt-4 font-display text-xl font-bold leading-relaxed sm:text-2xl">
                “{visionMission.vision}”
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-2xl border-2 border-navy/10 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-widest text-crimson">Our mission</p>
              <p className="mt-4 font-display text-xl font-bold leading-relaxed text-navy sm:text-2xl">
                {visionMission.mission}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14">
          <h3 className="heading-bar text-xl font-extrabold text-navy">Our commitments</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visionMission.commitments.map((c, i) => {
              const Icon = commitmentIcon(c.icon_hint)
              return (
                <Reveal key={c.title} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-navy/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy">
                      <Icon className="h-6 w-6 text-gold" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 font-display text-lg font-bold text-navy">{c.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-navy/70">{c.body}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="heading-bar text-xl font-extrabold text-navy">Our values</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {visionMission.values.map((v, i) => (
              <Reveal key={v.name} delay={i * 100}>
                <div className="h-full rounded-2xl bg-gradient-to-br from-navy to-navy-700 p-6 text-off-white shadow-lg">
                  <p className="font-display text-2xl font-extrabold text-gold">{v.name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{v.meaning}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
