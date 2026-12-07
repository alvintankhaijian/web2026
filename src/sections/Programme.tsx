import { useState } from 'react'
import { Clock } from 'lucide-react'
import { flagshipEvent } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

export function Programme() {
  const [activeDay, setActiveDay] = useState(0)
  const days = flagshipEvent.programme

  return (
    <section id="programme" className="songket-pattern bg-navy-800 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading eyebrow="Programme" title="Two days, one big kampung" />

        {/* Day tabs */}
        <div className="mt-10 flex justify-center" role="tablist" aria-label="Festival programme days">
          {days.map((day, i) => (
            <button
              key={day.day}
              role="tab"
              aria-selected={activeDay === i}
              onClick={() => setActiveDay(i)}
              className={`-ml-px w-1/2 max-w-[16rem] rounded-xl border px-4 py-3 text-sm font-bold transition first:ml-0 ${
                activeDay === i
                  ? 'border-gold bg-gold text-navy'
                  : 'border-white/15 bg-navy text-mist hover:border-gold/40 hover:text-off-white'
              }`}
            >
              {day.day}
            </button>
          ))}
        </div>

        {/* Timetable */}
        <Reveal className="mt-10" key={activeDay}>
          <ol className="relative space-y-4 border-l-2 border-gold/40 pl-6">
            {days[activeDay].items.map((item) => (
              <li key={`${item.time}-${item.title}`} className="relative">
                <span
                  className="absolute -left-[1.9rem] top-1.5 h-3 w-3 rounded-full border-2 border-navy-800 bg-gold"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1 rounded-xl border border-white/10 bg-navy p-4 sm:flex-row sm:items-center sm:gap-4">
                  <span className="flex items-center gap-1.5 font-display text-sm font-extrabold text-gold sm:w-20 sm:shrink-0">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.time}
                  </span>
                  <span className="text-sm leading-relaxed text-off-white">{item.title}</span>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
