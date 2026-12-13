import { Hero } from '../sections/Hero'
import { JoinSection } from '../sections/JoinSection'
import { CommunityPreview } from '../sections/CommunityPreview'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CommunityPreview />
      <JoinSection />
    </>
  )
}
