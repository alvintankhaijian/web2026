import { about } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StatCounter } from '../components/ui/StatCounter'

export function About() {
  return (
    <section id="about" className="songket-pattern-light bg-off-white py-20 text-navy sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="About us" title="What is Rantau UK?" dark />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h3 className="font-display text-2xl font-bold text-navy">
              {about.name} — <span className="text-crimson">{about.full_name}</span>
            </h3>
            <p className="mt-3 font-display text-lg font-semibold italic text-crimson">“{about.tagline}”</p>
            <p className="mt-5 leading-relaxed text-navy/80">{about.summary}</p>
            <p className="mt-4 leading-relaxed text-navy/80">{about.description}</p>
            <p className="mt-6 rounded-xl border-l-4 border-gold bg-white p-4 text-sm leading-relaxed text-navy/80 shadow-sm">
              <span className="font-bold">Did you know?</span> {about.name_meaning}
            </p>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal delay={150}>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                {about.key_facts.map((fact) => (
                  <StatCounter key={fact.label} value={fact.value} label={fact.label} dark />
                ))}
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-10">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-navy/60">
                  7 regional chapters
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {about.chapters.map((chapter) => (
                    <span
                      key={chapter}
                      className="rounded-full border border-navy/15 bg-white px-4 py-1.5 text-sm font-medium text-navy shadow-sm"
                    >
                      {chapter}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
