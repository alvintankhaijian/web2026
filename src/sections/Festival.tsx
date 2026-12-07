import { useEffect, useMemo, useState } from 'react'
import { UtensilsCrossed, Mic2, Wind, MessagesSquare, Sparkles } from 'lucide-react'
import { flagshipEvent } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StatCounter } from '../components/ui/StatCounter'

const HIGHLIGHT_ICONS = [UtensilsCrossed, Mic2, Wind, MessagesSquare, Sparkles]

/** Countdown to 12 June 2027, 11:00 UK time (Europe/London). */
function useCountdown() {
  const target = useMemo(() => {
    // 2027-06-12T11:00:00 in Europe/London. BST (UTC+1) applies on 12 June.
    return new Date('2027-06-12T10:00:00Z')
  }, [])
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const diff = Math.max(0, target.getTime() - now)
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const seconds = Math.floor((diff % 60_000) / 1000)
  return { days, hours, minutes, seconds }
}

function Countdown() {
  const { days, hours, minutes, seconds } = useCountdown()
  const units = [
    { value: days, label: 'Days' },
    { value: hours, label: 'Hours' },
    { value: minutes, label: 'Min' },
    { value: seconds, label: 'Sec' },
  ]
  return (
    <div className="flex justify-center gap-3 sm:gap-4" role="timer" aria-label="Countdown to Festival Rantau 2027">
      {units.map((u) => (
        <div
          key={u.label}
          className="min-w-[4.5rem] rounded-2xl border border-gold/30 bg-navy/60 px-3 py-3 text-center backdrop-blur-sm sm:min-w-[5rem]"
        >
          <div className="font-display text-3xl font-extrabold text-gold sm:text-4xl">
            {String(u.value).padStart(2, '0')}
          </div>
          <div className="mt-1 text-xs font-semibold uppercase tracking-widest text-mist">{u.label}</div>
        </div>
      ))}
    </div>
  )
}

export function Festival() {
  return (
    <section id="festival" className="relative overflow-hidden bg-navy py-20 sm:py-24">
      {/* Day-to-night sky: warm festival daylight at top fading into pasar malam night */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-crimson/25 via-navy-700/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-navy-800 via-navy-800/60 to-transparent"
        aria-hidden="true"
      />
      {/* Pasar malam string lights along the bottom */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-70"
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 10 Q 150 40 300 10 T 600 10 T 900 10 T 1200 10" fill="none" stroke="#F5C400" strokeWidth="1.5" />
        {[75, 225, 375, 525, 675, 825, 975, 1125].map((x, i) => (
          <g key={x}>
            <line x1={x} y1="26" x2={x} y2="46" stroke="#F5C400" strokeWidth="1" />
            <circle cx={x} cy={54} r="8" fill={i % 2 ? '#F5C400' : '#B4182D'} opacity="0.9" />
            <circle cx={x} cy={54} r="14" fill={i % 2 ? '#F5C400' : '#B4182D'} opacity="0.2" />
          </g>
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Flagship event"
          title="Festival Rantau 2027"
          intro={flagshipEvent.tagline}
        />

        <Reveal className="mt-8">
          <div className="mx-auto max-w-2xl rounded-2xl border border-gold/25 bg-navy-800/60 p-6 backdrop-blur-sm">
            <p className="text-center font-display text-lg font-bold text-gold">
              {flagshipEvent.dates.display} · {flagshipEvent.hours}
            </p>
            <p className="mt-1 text-center text-sm text-mist">
              {flagshipEvent.venue} · All times UK (Europe/London)
            </p>
            <div className="mt-6">
              <Countdown />
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-8">
          <p className="mx-auto max-w-3xl text-center leading-relaxed text-mist">{flagshipEvent.description}</p>
        </Reveal>

        {/* Last year's stats */}
        <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {flagshipEvent.last_year.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <StatCounter value={stat.value} label={stat.label} />
            </Reveal>
          ))}
        </div>

        {/* Highlights */}
        <div className="mt-14">
          <h3 className="heading-bar text-xl font-extrabold text-off-white">Festival highlights</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {flagshipEvent.highlights.map((h, i) => {
              const Icon = HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length]
              return (
                <Reveal key={h.title} delay={(i % 3) * 100}>
                  <div className="h-full rounded-2xl border border-white/10 bg-navy-800/70 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-gold/40">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson/25">
                      <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 font-display text-lg font-bold text-off-white">{h.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{h.body}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
