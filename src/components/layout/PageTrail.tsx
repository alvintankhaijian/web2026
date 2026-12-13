import { useLocation } from 'react-router-dom'
const pages = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/history', label: 'History' },
  { path: '/vision-mission', label: 'Vision & Mission' },
  { path: '/committee', label: 'Committee' },
  { path: '/festival', label: 'Festival' },
  { path: '/tickets', label: 'Tickets' },
  { path: '/get-involved', label: 'Get Involved' },
]
export function PageTrail() {
  const { pathname } = useLocation()
  const index = pages.findIndex(page => page.path === pathname)
  if (index < 1) return null
  const previous = pages[index-1]
  const next = pages[(index+1)%pages.length]
  return <nav className="page-trail" aria-label="Explore more pages"><a href={`#${previous.path}`}><span>Previous</span>{previous.label}</a><a href={`#${next.path}`}><span>Next</span>{next.label}</a></nav>
}
