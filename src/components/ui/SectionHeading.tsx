interface SectionHeadingProps {
  eyebrow: string
  title: string
  intro?: string
  dark?: boolean
}

export function SectionHeading({ eyebrow, title, intro, dark = false }: SectionHeadingProps) {
  return (
    <div className="section-heading mx-auto max-w-3xl text-center">
      <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${dark ? 'text-crimson' : 'text-gold'}`}>
        {eyebrow}
      </p>
      <h2
        className={`heading-bar mt-3 inline-block text-3xl font-extrabold sm:text-4xl ${
          dark ? 'text-navy' : 'text-off-white'
        }`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg ${dark ? 'text-navy/70' : 'text-mist'}`}>{intro}</p>}
    </div>
  )
}
