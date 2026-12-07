import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { History } from './sections/History'
import { VisionMission } from './sections/VisionMission'
import { Committee } from './sections/Committee'
import { Festival } from './sections/Festival'
import { Programme } from './sections/Programme'
import { Venue } from './sections/Venue'
import { Tickets } from './sections/Tickets'
import { GetInvolved } from './sections/GetInvolved'
import { JoinSection } from './sections/JoinSection'

function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <History />
        <VisionMission />
        <Committee />
        <Festival />
        <Programme />
        <Venue />
        <Tickets />
        <GetInvolved />
        <JoinSection />
      </main>
      <Footer />
    </>
  )
}

export default App
