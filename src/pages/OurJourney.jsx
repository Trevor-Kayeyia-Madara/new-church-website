import { Helmet } from 'react-helmet-async'
import AboutHero from '../components/AboutHero'
import Header from '../components/Header'
import Footer from '../components/Footer'

const journey = [
  {
    chapter: 'Foundation',
    title: 'A Humble Beginning',
    detail:
      'Deliverance Church Utawala began in 2008 under the leadership of Pst. William Ouna, meeting at Utawala Shopping Centre in a simple mabati structure. The first congregation numbered about 30 people.',
  },
  {
    chapter: 'Growth',
    title: 'Building Community',
    detail:
      'In 2009, the church moved to its current grounds. The congregation grew, and ministries were established to serve different generations.',
  },
  {
    chapter: 'Expansion',
    title: 'Serving Beyond the Church',
    detail:
      'The church launched outreach programs, community services, and a church school to serve the wider community and disciple the next generation.',
  },
  {
    chapter: 'Present',
    title: 'Our Church Today',
    detail:
      'Today, we continue to equip believers for the mission of God, with a vision to serve people in Africa and beyond.',
  },
]

export default function OurJourney() {
  return (
    <>
      <Helmet>
        <title>Our Journey | Deliverance Church Int'l Utawala</title>
        <meta name="description" content="Discover the story of Deliverance Church International – Utawala, from its humble beginnings in 2008 to the growing church community today serving Nairobi and beyond." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/our-journey" />
        <meta property="og:title" content="Our Journey | Deliverance Church Int'l Utawala" />
        <meta property="og:description" content="Discover the story of our church, from its humble beginnings in 2008 to the growing church community today." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/our-journey" />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
        <Header />
        <main className="flex-1">
          <AboutHero
            title="Our Journey"
            emphasis="Journey"
            ending=""
            description="The story of our church, from its beginnings in Utawala to today."
            photoLabel="Heritage Photograph"
            image="https://images.pixieset.com/926531021/da43e32beeaa2646d033564d3eee458a-medium.jpg"
          />
        <section className="border-b border-light-outline-variant bg-light-surface py-10 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-page-margin">
            <h2 className="font-headline text-[26px] leading-[32px] font-bold text-light-primary md:text-[36px] md:leading-[42px]">
              Our Story
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 md:gap-6">
              {journey.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-3xl border border-light-outline-variant border-t-4 bg-light-surface-container-lowest p-6"
                  style={{ borderTopColor: index === 0 || index === 3 ? 'var(--color-light-primary)' : 'var(--color-brand-gold)' }}
                >
                  <div className="flex items-center justify-between gap-4 font-label text-label-sm text-light-secondary">
                    <span>{step.chapter}</span>
                    <span aria-label={`Chapter ${index + 1}`}>0{index + 1}</span>
                  </div>
                  <h3 className="mt-3 font-title text-title-lg text-light-primary">{step.title}</h3>
                  <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </>
  )
}
