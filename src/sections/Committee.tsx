import { useState } from 'react'
import { Quote, MapPin, Home } from 'lucide-react'
import { committee } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

/** Deterministic pastel gradient per member, used until real avatars are added. */
function avatarGradient(name: string) {
  const palettes = [
    'from-gold/80 to-crimson/70',
    'from-crimson/70 to-navy',
    'from-gold/70 to-navy-700',
    'from-navy-700 to-gold/60',
    'from-crimson/60 to-gold/60',
  ]
  let hash = 0
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) % 997
  return palettes[hash % palettes.length]
}

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
}

export function Committee() {
  const [flipped, setFlipped] = useState<string | null>(null)

  return (
    <section id="committee" className="songket-pattern bg-navy py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The team"
          title="Meet the committee"
          intro={`${committee.intro} Term ${committee.term}.`}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {committee.members.map((member, i) => (
            <Reveal key={member.name} delay={(i % 4) * 100}>
              <button
                type="button"
                onClick={() => setFlipped(flipped === member.name ? null : member.name)}
                className="group h-full w-full text-left"
                aria-pressed={flipped === member.name}
              >
                <div className="h-full rounded-2xl border border-white/10 bg-navy-800 p-6 shadow-lg transition hover:-translate-y-1 hover:border-gold/40">
                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradient(
                      member.name,
                    )} font-display text-2xl font-extrabold text-navy`}
                    aria-hidden="true"
                  >
                    {initials(member.name)}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-off-white">{member.name}</h3>
                  <p className="text-sm font-semibold text-gold">{member.role}</p>

                  <div className="mt-3 space-y-1.5 text-xs text-mist">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-crimson" aria-hidden="true" />
                      From {member.hometown}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Home className="h-3.5 w-3.5 shrink-0 text-crimson" aria-hidden="true" />
                      Based in {member.uk_base}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-mist">{member.bio}</p>

                  {flipped === member.name ? (
                    <div className="mt-4 rounded-xl bg-navy p-4">
                      <Quote className="h-4 w-4 text-gold" aria-hidden="true" />
                      <p className="mt-1.5 text-sm italic leading-relaxed text-off-white">“{member.quote}”</p>
                    </div>
                  ) : (
                    <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold group-hover:text-gold-soft">
                      Tap for their quote →
                    </p>
                  )}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
