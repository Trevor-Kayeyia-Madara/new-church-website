import { Helmet } from 'react-helmet-async'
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
    <>
      <Helmet>
        <title>Deliverance Church Int'l Utawala | The Church of Choice</title>
        <meta name="description" content="Connect with Deliverance Church International – Utawala, a church community in Nairobi, Kenya. Join us for worship, fellowship, discipleship, and service." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/" />
        <meta property="og:title" content="Deliverance Church Int'l Utawala | The Church of Choice" />
        <meta property="og:description" content="Connect with Deliverance Church International – Utawala, a church community in Nairobi, Kenya. Join us for worship, fellowship, discipleship, and service." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/" />
        <meta property="og:image" content="https://pictime7eus1public-pub-hdf3hecqdpaqeuev.a02.azurefd.net/pictures/54/914/54914692/53j5114gqyrokwze3b/lowres/12804410366.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Deliverance Church Int'l Utawala | The Church of Choice" />
        <meta name="twitter:description" content="Connect with Deliverance Church International – Utawala, a church community in Nairobi, Kenya." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Church",
            "name": "Deliverance Church International – Utawala",
            "description": "A church community in Nairobi, Kenya dedicated to worship, fellowship, discipleship, and service.",
            "url": "https://new-church-website-nine.vercel.app/",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Utawala",
              "addressRegion": "Nairobi",
              "addressCountry": "KE"
            },
            "sameAs": []
          })}
        </script>
      </Helmet>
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
    </>
  )
}

export default Home
