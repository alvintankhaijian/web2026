import { flagshipEvent } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MockFormModal } from '../components/ui/MockFormModal'
import { useState } from 'react'

export function Tickets() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <section id="tickets" className="songket-pattern-light bg-off-white py-20 text-navy sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Tickets"
          title="Join us at Riverside Fields"
          intro="Everyone is welcome, Malaysian or not. Under 12s go free."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {flagshipEvent.tickets.map((ticket, i) => {
            const earlyBird = i === 0
            const free = ticket.price === 'Free'
            return (
              <Reveal key={ticket.type} delay={i * 100}>
                {/* Perforated ticket card */}
                <div
                  className={`relative flex h-full flex-col rounded-2xl p-6 shadow-lg transition hover:-translate-y-1 ${
                    earlyBird
                      ? 'bg-gradient-to-br from-crimson to-crimson-dark text-off-white ring-4 ring-gold'
                      : 'border border-navy/10 bg-white text-navy'
                  }`}
                >
                  {/* Perforation notches */}
                  <span
                    className={`absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full ${
                      earlyBird ? 'bg-off-white' : 'bg-off-white'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-off-white"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute left-3 right-3 top-1/2 border-t-2 border-dashed opacity-30"
                    aria-hidden="true"
                  />

                  {earlyBird && (
                    <span className="mb-3 inline-block self-start rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-navy">
                      Best value
                    </span>
                  )}
                  <h3 className="font-display text-lg font-bold">{ticket.type}</h3>
                  <p className={`mt-3 font-display text-4xl font-extrabold ${earlyBird ? 'text-gold' : 'text-crimson'}`}>
                    {ticket.price}
                  </p>
                  <div className="mt-auto pt-6">
                    <button
                      onClick={() => setModalOpen(true)}
                      className={`w-full rounded-full py-2.5 text-sm font-bold transition ${
                        earlyBird
                          ? 'bg-gold text-navy hover:bg-gold-soft'
                          : 'bg-navy text-off-white hover:bg-navy-700'
                      }`}
                    >
                      {free ? 'Reserve free entry' : 'Get tickets'}
                    </button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Festival CTAs */}
        <Reveal delay={150}>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {flagshipEvent.ctas.map((cta, i) => (
              <a
                key={cta.label}
                href={cta.href === '#tickets' ? '#/tickets' : '#/get-involved'}
                className={`w-full rounded-full px-7 py-3.5 text-center text-sm font-bold transition sm:w-auto ${
                  i === 0
                    ? 'bg-gold text-navy hover:bg-gold-soft'
                    : 'border-2 border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-off-white'
                }`}
              >
                {cta.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <MockFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Get Festival Rantau tickets"
        fields={[
          { label: 'Full name', type: 'text' },
          { label: 'Email address', type: 'email' },
          { label: 'Number of tickets', type: 'text' },
        ]}
        submitLabel="Reserve tickets"
        successMessage="Terima kasih! Your tickets are reserved (example only)."
      />
    </section>
  )
}
