interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
}

/** Content renders immediately; motion is reserved for user interactions. */
export function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className}>{children}</div>
}
