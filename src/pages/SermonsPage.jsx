import { Helmet } from 'react-helmet-async'
import { ArrowUpRight, Radio } from 'lucide-react'
import AboutHero from '../components/AboutHero'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SermonsSection from '../components/sections/SermonsSection'
import { youtubeChannelId } from '../data/homepageImages'

const liveStreamUrl = `https://www.youtube.com/channel/${youtubeChannelId}/live`

export default function SermonsPage() {
  return (
    <>
      <Helmet>
        <title>Sermons & Live Stream | Deliverance Church Int'l Utawala</title>
        <meta name="description" content="Watch sermons and join live services from Deliverance Church International – Utawala. Catch up on messages or worship with us online." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/sermons" />
        <meta property="og:title" content="Sermons & Live Stream | Deliverance Church Int'l Utawala" />
        <meta property="og:description" content="Watch sermons and join live services from Deliverance Church International – Utawala." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/sermons" />
      </Helmet>
      <div className="flex min-h-screen flex-col bg-light-surface font-body text-light-on-surface antialiased">
        <Header />
        <main className="flex-1">
          <AboutHero
            title="Sermons & Live"
            emphasis="Sermons"
            ending="& Live"
            description="Catch up on a message or join us online when a service is live."
            photoLabel="Worship & Teaching"
            image='https://images.pixieset.com/182312721/694c7f774e060c0a1969cb444b3a96bd-xlarge.jpg'
          />

        <SermonsSection />

        <section className="border-b border-light-outline-variant bg-light-surface-container-low py-10 md:py-14">
          <div className="mx-auto max-w-7xl px-5 md:px-6 lg:px-8 xl:px-page-margin">
            <div className="relative isolate overflow-hidden rounded-2xl bg-brand-maroon-deep text-light-on-primary">
              <img
                src="/547A5365.jpg"
                alt="Congregation worshipping together"
                className="absolute inset-0 -z-20 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 -z-10 bg-brand-maroon-deep/75" aria-hidden="true" />
              <div className="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:p-10">
                <div className="max-w-2xl">
                  <p className="mb-2 inline-flex items-center gap-2 font-label text-label-md uppercase tracking-widest text-brand-gold-bright">
                    <Radio size={16} aria-hidden="true" />
                    Watch Live
                  </p>
                  <h2 className="font-headline text-headline-md md:text-headline-lg">
                    Join us for worship online
                  </h2>
                  <p className="mt-2 font-body text-body-md text-light-on-primary-container">
                    Visit our YouTube channel to watch when a service is live.
                  </p>
                </div>
                <a
                  href={liveStreamUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-light-secondary-container px-6 py-3 font-label text-label-lg text-light-on-secondary-container transition-colors hover:bg-brand-gold md:self-center"
                >
                  Open live stream
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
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
