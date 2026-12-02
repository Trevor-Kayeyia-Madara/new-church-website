import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/sections/HeroSection'
import IdentitySection from '../components/sections/IdentitySection'
import LeadershipSection from '../components/sections/LeadershipSection'
import MinistriesSection from '../components/sections/MinistriesSection'
import DominionSchoolSection from '../components/sections/DominionSchoolSection'
import SermonsSection from '../components/sections/SermonsSection'
import EventsSection from '../components/sections/EventsSection'
import InvolvementSection from '../components/sections/InvolvementSection'

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header />
      <main id="top" className="flex-1">
        <HeroSection />
        <IdentitySection />
        <LeadershipSection />
        <MinistriesSection />
        <DominionSchoolSection />
        <SermonsSection />
        <EventsSection />
        <InvolvementSection />
      </main>
      <Footer />
    </div>
  )
}

export default Home
