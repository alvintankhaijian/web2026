import { PageTrail } from './components/layout/PageTrail'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import HistoryPage from './pages/HistoryPage'
import VisionMissionPage from './pages/VisionMissionPage'
import CommitteePage from './pages/CommitteePage'
import FestivalPage from './pages/FestivalPage'
import TicketsPage from './pages/TicketsPage'
import GetInvolvedPage from './pages/GetInvolvedPage'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <Navbar />
      <p className="demo-notice">Demo content — fictional organisation</p>
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/vision-mission" element={<VisionMissionPage />} />
          <Route path="/committee" element={<CommitteePage />} />
          <Route path="/festival" element={<FestivalPage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <PageTrail />
      </main>
      <Footer />
    </HashRouter>
  )
}

export default App
