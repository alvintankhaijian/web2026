import { useState } from 'react'
import { optionalExtras } from '../data/content'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { MockFormModal } from '../components/ui/MockFormModal'

type ModalKind = 'join' | 'volunteer' | 'stall' | null

export function JoinSection() {
  const [modal, setModal] = useState<ModalKind>(null)

  const modals = {
    join: {
      title: 'Join Rantau UK — it’s free',
      fields: [
        { label: 'Full name', type: 'text' as const },
        { label: 'Email address', type: 'email' as const },
        { label: 'Where do you live in the UK?', type: 'text' as const },
      ],
      submitLabel: 'Join Rantau UK',
      successMessage: 'Selamat datang! Welcome to Rantau UK (example only).',
    },
    volunteer: {
      title: 'Volunteer at Festival Rantau',
      fields: [
        { label: 'Full name', type: 'text' as const },
        { label: 'Email address', type: 'email' as const },
        { label: 'How would you like to help?', type: 'textarea' as const },
      ],
      submitLabel: 'Sign up to volunteer',
      successMessage: 'Terima kasih! We’ll be in touch (example only).',
    },
    stall: {
      title: 'Apply for a stall',
      fields: [
        { label: 'Business / association name', type: 'text' as const },
        { label: 'Contact email', type: 'email' as const },
        { label: 'What would you sell or showcase?', type: 'textarea' as const },
      ],
      submitLabel: 'Apply for a stall',
      successMessage: 'Application received (example only). Jumpa di Jalan Makan!',
    },
  }

  return (
    <section id="join" className="bg-off-white py-20 text-navy sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <SectionHeading
          eyebrow="Join the network"
          title="Everyone with a connection to Malaysia is welcome"
          intro={optionalExtras.get_involved[0].body}
        />
        <Reveal delay={100}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => setModal('join')}
              className="w-full rounded-full bg-gold px-8 py-3.5 text-sm font-bold text-navy transition hover:bg-gold-soft sm:w-auto"
            >
              Join Rantau UK — it's free
            </button>
            <button
              onClick={() => setModal('volunteer')}
              className="w-full rounded-full border-2 border-navy/30 px-8 py-3.5 text-sm font-bold text-navy transition hover:border-navy hover:bg-navy hover:text-off-white sm:w-auto"
            >
              Volunteer with us
            </button>
            <button
              onClick={() => setModal('stall')}
              className="w-full rounded-full border-2 border-navy/30 px-8 py-3.5 text-sm font-bold text-navy transition hover:border-navy hover:bg-navy hover:text-off-white sm:w-auto"
            >
              Apply for a stall
            </button>
          </div>
        </Reveal>
      </div>

      <MockFormModal
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal ? modals[modal].title : ''}
        fields={modal ? modals[modal].fields : []}
        submitLabel={modal ? modals[modal].submitLabel : ''}
        successMessage={modal ? modals[modal].successMessage : ''}
      />
    </section>
  )
}
