import { flagshipEvent } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

/** Illustrated fictional venue map — no real map embed, per the brief. */
function VenueIllustration() {
  return (
    <svg
      viewBox="0 0 640 420"
      className="h-auto w-full"
      role="img"
      aria-label="Illustrated map of Riverside Fields — a fictional venue"
    >
      {/* Grass field */}
      <rect width="640" height="420" rx="20" fill="#1c2560" />
      <rect x="16" y="16" width="608" height="388" rx="14" fill="#20301f" opacity="0.55" />

      {/* River along the right */}
      <path
        d="M540 0 C 500 120, 580 220, 520 300 C 490 345, 500 390, 520 420 L 640 420 L 640 0 Z"
        fill="#2a4a7a"
      />
      <path
        d="M540 0 C 500 120, 580 220, 520 300 C 490 345, 500 390, 520 420"
        fill="none"
        stroke="#6f9fd8"
        strokeWidth="3"
        opacity="0.6"
      />
      <text x="580" y="210" fill="#cfe0f5" fontSize="15" fontFamily="sans-serif" transform="rotate(78 580 210)">
        The River
      </text>

      {/* Main stage */}
      <g transform="translate(110 80)">
        <path d="M-50 30 L0 -18 L50 30 Z" fill="#B4182D" />
        <rect x="-38" y="30" width="76" height="26" fill="#0B1033" />
        <text x="0" y="48" textAnchor="middle" fill="#F5C400" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
          PENTAS UTAMA
        </text>
      </g>

      {/* Jalan Makan — row of stalls */}
      <g fontFamily="sans-serif">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${150 + i * 62} 220)`}>
            <rect x="-22" y="0" width="44" height="30" rx="4" fill={i % 2 ? '#B4182D' : '#F5C400'} opacity="0.9" />
            <path d={`M-26 0 L0 -14 L26 0 Z`} fill={i % 2 ? '#8f1123' : '#d9a900'} />
            <rect x="-14" y="10" width="28" height="10" rx="2" fill="#0B1033" opacity="0.7" />
          </g>
        ))}
        <text x="310" y="290" textAnchor="middle" fill="#F5C400" fontSize="16" fontWeight="bold">
          JALAN MAKAN — 60 STALLS
        </text>
      </g>

      {/* Kampung kids zone */}
      <g transform="translate(130 340)" fontFamily="sans-serif">
        <path d="M-40 0 L0 -26 L40 0 Z" fill="#F5C400" opacity="0.85" />
        <rect x="-28" y="0" width="56" height="22" fill="#0B1033" />
        <text x="0" y="15" textAnchor="middle" fill="#F5C400" fontSize="11" fontWeight="bold">
          KIDS
        </text>
        <text x="0" y="42" textAnchor="middle" fill="#c9cde4" fontSize="12">
          Kampung Kids
        </text>
      </g>

      {/* Talks tent */}
      <g transform="translate(400 340)" fontFamily="sans-serif">
        <rect x="-42" y="-16" width="84" height="38" rx="10" fill="#6f9fd8" opacity="0.85" />
        <text x="0" y="8" textAnchor="middle" fill="#0B1033" fontSize="12" fontWeight="bold">
          RANTAU TALKS
        </text>
      </g>

      {/* Entrances */}
      <g fontFamily="sans-serif" fill="#F5F6FA">
        <rect x="20" y="200" width="14" height="44" rx="4" fill="#F5C400" />
        <text x="34" y="196" fontSize="11">Main gate</text>
        <rect x="470" y="40" width="14" height="44" rx="4" fill="#F5C400" />
        <text x="400" y="36" fontSize="11">Riverside gate</text>
      </g>

      {/* Compass */}
      <g transform="translate(590 60)">
        <circle r="16" fill="none" stroke="#F5C400" strokeWidth="1.5" />
        <path d="M0 -12 L4 4 L0 0 L-4 4 Z" fill="#F5C400" />
        <text y="-20" textAnchor="middle" fill="#F5C400" fontSize="11" fontFamily="sans-serif">
          N
        </text>
      </g>
    </svg>
  )
}

export function Venue() {
  return (
    <section id="venue" className="songket-pattern bg-navy py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The venue"
          title="Riverside Fields, London"
          intro="A fictional green space by the river — here's how it all fits together."
        />
        <Reveal className="mt-12">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-gold/30 shadow-2xl">
            <VenueIllustration />
          </div>
          <p className="mt-4 text-center text-xs text-mist/70">
            Illustration only — Riverside Fields is a fictional venue. (Demo content — fictional organisation)
          </p>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-6 text-center text-sm text-mist">{flagshipEvent.hours} · {flagshipEvent.dates.display}</p>
        </Reveal>
      </div>
    </section>
  )
}
