import { Helmet } from 'react-helmet-async'
import { CalendarDays } from 'lucide-react'
import AboutHero from '../components/AboutHero'
import Footer from '../components/Footer'
import Header from '../components/Header'
import EventsSection from '../components/sections/EventsSection'

export default function EventsPage() {
  return (
    <>
      <Helmet>
        <title>Events & Gatherings | Deliverance Church Int'l Utawala</title>
        <meta name="description" content="Find out when Deliverance Church International – Utawala meets for services and fellowship. Check our service schedule and upcoming special events." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/events" />
        <meta property="og:title" content="Events & Gatherings | Deliverance Church Int'l Utawala" />
        <meta property="og:description" content="Find out when we meet for services and fellowship, and check back for special events." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/events" />
      </Helmet>
      <div className="flex min-h-screen flex-col bg-light-surface font-body text-light-on-surface antialiased">
        <Header />
        <main className="flex-1">
          <AboutHero
            title="Events & Gatherings"
            emphasis="Events"
            ending="at DCI Utawala"
            description="Find out when we meet for services and fellowship, and check back for special events."
            photoLabel="Church Gatherings"
          />

        <EventsSection showAllLink={false} />

        <section className="border-b border-light-outline-variant bg-light-surface-container-low py-10 md:py-14">
          <div className="mx-auto max-w-7xl px-5 md:px-6 lg:px-8 xl:px-page-margin">
            <div className="flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:flex-row sm:items-start sm:gap-4 md:p-8">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container">
                <CalendarDays size={21} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-title text-title-lg text-light-primary">Special Events</h2>
                <p className="mt-1 max-w-prose font-body text-body-md text-light-on-surface-variant">
                  Check back here for details of upcoming special events.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </>
  )
}
