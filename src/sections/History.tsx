import { history } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

export function History() {
  return (
    <section id="history" className="songket-pattern bg-navy py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our story" title="From a mailing list to a nationwide network" intro={history.intro} />

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Vertical line */}
          <div
            className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold via-crimson to-gold/40 sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden="true"
          />

          {history.milestones.map((milestone, i) => {
            const left = i % 2 === 0
            return (
              <Reveal key={milestone.year} className="relative mb-12 last:mb-0">
                {/* Dot */}
                <div
                  className="absolute left-4 top-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-navy bg-gold shadow-[0_0_0_4px_rgba(245,196,0,0.2)] sm:left-1/2"
                  aria-hidden="true"
                />
                <div
                  className={`ml-10 sm:ml-0 sm:w-[calc(50%-2.5rem)] ${
                    left ? 'sm:mr-auto sm:text-right' : 'sm:ml-auto'
                  }`}
                >
                  <div className="rounded-2xl border border-white/10 bg-navy-800 p-6 shadow-lg transition hover:border-gold/40">
                    <span className="inline-block rounded-full bg-crimson px-3.5 py-1 font-display text-sm font-extrabold text-off-white">
                      {milestone.year}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-off-white">{milestone.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{milestone.body}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
