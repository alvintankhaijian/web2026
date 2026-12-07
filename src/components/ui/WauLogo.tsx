export function WauLogo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0B1033" />
      <g transform="translate(32 30)">
        <path
          d="M0 -18 C 10 -14, 14 -6, 12 4 C 10 12, 4 16, 0 18 C -4 16, -10 12, -12 4 C -14 -6, -10 -14, 0 -18 Z"
          fill="#F5C400"
        />
        <circle cx="0" cy="-4" r="5" fill="#0B1033" />
        <circle cx="0" cy="8" r="3" fill="#0B1033" />
        <path d="M0 18 L 0 30" stroke="#F5C400" strokeWidth="2" />
        <path d="M0 26 L -7 33 M0 26 L 7 33" stroke="#F5C400" strokeWidth="2" fill="none" />
      </g>
    </svg>
  )
}
