import { about, heroCtas } from '../data/content'
import { Reveal } from '../components/ui/Reveal'

function HeroWau() {
  return (
    <svg
      viewBox="0 0 200 260"
      className="wau-float h-56 w-auto sm:h-72 lg:h-80"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wau-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5C400" />
          <stop offset="100%" stopColor="#B4182D" />
        </linearGradient>
      </defs>
      {/* Wau bulan — crescent-shaped Malaysian kite */}
      <g transform="translate(100 90)">
        <path
          d="M0 -80 C 45 -62, 62 -25, 52 18 C 44 50, 20 70, 0 78 C -20 70, -44 50, -52 18 C -62 -25, -45 -62, 0 -80 Z"
          fill="url(#wau-body)"
          stroke="#0B1033"
          strokeWidth="3"
        />
        <path
          d="M0 -80 C 45 -62, 62 -25, 52 18 C 44 50, 20 70, 0 78 C -20 70, -44 50, -52 18 C -62 -25, -45 -62, 0 -80 Z"
          fill="none"
          stroke="#F5C400"
          strokeWidth="1.5"
          stroke-dasharray="6 8"
        />
        <circle cx="0" cy="-18" r="17" fill="#0B1033" opacity="0.9" />
        <circle cx="0" cy="30" r="11" fill="#0B1033" opacity="0.9" />
        <circle cx="0" cy="-18" r="17" fill="none" stroke="#F5C400" strokeWidth="2" />
        <circle cx="0" cy="30" r="11" fill="none" stroke="#F5C400" strokeWidth="2" />
      </g>
      <g className="wau-tail">
        <path d="M100 168 C 100 190, 100 205, 100 225" stroke="#F5C400" strokeWidth="3" fill="none" />
        <path d="M100 190 C 88 196, 80 204, 76 214" stroke="#F5C400" strokeWidth="2.5" fill="none" />
        <path d="M100 200 C 112 206, 120 214, 124 224" stroke="#F5C400" strokeWidth="2.5" fill="none" />
        <circle cx="76" cy="216" r="5" fill="#B4182D" />
        <circle cx="124" cy="226" r="5" fill="#F5C400" />
        <circle cx="100" cy="228" r="5" fill="#B4182D" />
      </g>
    </svg>
  )
}

export function Hero() {
  return (
    <section id="top" className="songket-pattern relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-800/60 via-transparent to-navy" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-crimson/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:flex-row lg:justify-between lg:gap-6 lg:pt-40">
        <div className="max-w-2xl text-center lg:text-left">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
              Example content — for illustration only
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight text-off-white sm:text-5xl lg:text-6xl">
              Far from home, <span className="text-gold">close at heart.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-4 text-lg font-semibold text-mist">
              {about.full_name} · Est. {about.founded}
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-mist lg:max-w-lg">
              {about.name_meaning}
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              {heroCtas.map((cta, i) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  className={`w-full rounded-full px-7 py-3.5 text-center text-sm font-bold transition sm:w-auto ${
                    i === 0
                      ? 'bg-gold text-navy hover:bg-gold-soft'
                      : 'border-2 border-gold/60 text-gold hover:bg-gold/10'
                  }`}
                >
                  {cta.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="shrink-0">
          <HeroWau />
        </Reveal>
      </div>
    </section>
  )
}
