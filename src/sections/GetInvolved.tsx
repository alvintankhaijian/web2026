import { Handshake, HeartHandshake, Users, Sprout } from 'lucide-react'
import { optionalExtras } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const INVOLVED_ICONS = [Users, HeartHandshake, Handshake, Sprout]

export function GetInvolved() {
  return (
    <section id="get-involved" className="songket-pattern-light bg-off-white py-20 text-navy sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Get involved" title="There's a place for you here" dark />

        {/* Testimonials */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {optionalExtras.testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <figure className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-7 shadow-sm">
                <blockquote className="flex-1 text-lg italic leading-relaxed text-navy/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-crimson/70 to-gold/70 font-display font-extrabold text-navy"
                    aria-hidden="true"
                  >
                    {t.name[0]}
                  </span>
                  <span>
                    <span className="block font-display font-bold text-navy">{t.name}</span>
                    <span className="block text-sm text-navy/60">{t.context}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Get involved cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {optionalExtras.get_involved.map((item, i) => {
            const Icon = INVOLVED_ICONS[i % INVOLVED_ICONS.length]
            return (
              <Reveal key={item.title} delay={i * 100}>
                <div className="h-full rounded-2xl bg-navy p-6 text-off-white shadow-lg transition hover:-translate-y-1">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15">
                    <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{item.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
