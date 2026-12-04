import { Helmet } from 'react-helmet-async'
import { ArrowRight, BookOpen, Eye, Heart, Lightbulb, Target, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import AboutHero from '../components/AboutHero'
import Header from '../components/Header'
import Footer from '../components/Footer'

const values = [
  { name: 'Love', icon: Heart },
  { name: 'Fellowship', icon: Users },
  { name: 'Faith', icon: BookOpen },
  { name: 'Wisdom', icon: Lightbulb },
  { name: 'Excellence', icon: Target }
]

export default function MissionVision() {
  return (
    <>
      <Helmet>
        <title>Mission & Vision | Deliverance Church Int'l Utawala</title>
        <meta name="description" content="Learn about Deliverance Church International – Utawala's mission to equip mankind for the mission of God, and our vision to transform and empower people in Africa and beyond." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/mission-vision" />
        <meta property="og:title" content="Mission & Vision | Deliverance Church Int'l Utawala" />
        <meta property="og:description" content="Learn about our mission to equip mankind for the mission of God, and our vision to transform and empower people in Africa and beyond." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/mission-vision" />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
        <Header />
        <main className="flex-1">
          <AboutHero
            title="Mission & Vision"
            emphasis="Mission"
            ending="& Vision"
            description="Learn about the mission, vision, and values that guide our church."
            photoLabel="Worship & Calling Photograph"
            image="https://images.pixieset.com/395227521/eeeb1128ed0f1200c07ab5fd28290e06-large.jpg"
          />

        <section className="border-b border-light-outline-variant bg-light-surface py-10 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-2 md:gap-8 md:px-page-margin">
            <article className="flex flex-col gap-4 rounded-3xl bg-light-primary-container p-6 text-light-on-primary md:p-10">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-gold/60 text-brand-gold-bright">
                  <Target size={22} aria-hidden="true" />
                </span>
                <h2 className="font-title text-title-lg text-light-on-primary">Our Mission</h2>
              </div>
              <p className="font-headline text-[20px] leading-[28px] font-semibold md:text-[28px] md:leading-[34px]">
                “To Equip Mankind For The Mission Of God.”
              </p>
              <p className="font-body text-body-md text-light-on-primary-container">
                We believe every believer has a part in God&apos;s mission. We want to help people
                grow in faith and serve God in church and in daily life.
              </p>
            </article>
            <article className="flex flex-col gap-4 rounded-3xl border border-brand-gold/40 bg-light-tertiary-container p-6 text-light-on-tertiary-container md:p-10">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary">
                  <Eye size={22} aria-hidden="true" />
                </span>
                <h2 className="font-title text-title-lg text-light-primary">Our Vision</h2>
              </div>
              <p className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary md:text-[28px] md:leading-[34px]">
                “The Apostolic Church Of Choice transforming &amp; empowering mankind in Africa and beyond.”
              </p>
              <p className="font-body text-body-md">
                We seek to serve and equip people in Africa and beyond through worship,
                teaching, and service.
              </p>
            </article>
          </div>
        </section>

        <section className="border-b border-light-outline-variant bg-light-surface-container-low py-10 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-page-margin">
            <h2 className="font-headline text-[26px] leading-[32px] font-bold text-light-primary md:text-[36px] md:leading-[42px]">Our Core Values</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {values.map(({ name, icon: Icon }) => (
                <li key={name} className="flex items-center gap-4 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-5 lg:flex-col lg:items-start lg:p-6">
                  <Icon size={28} className="text-light-secondary" aria-hidden="true" />
                  <h3 className="font-title text-title-lg text-light-primary">{name}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-light-surface px-5 py-10 md:px-page-margin md:py-16">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-light-primary-container p-6 text-light-on-primary md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-xl">
              <h2 className="font-headline text-headline-md">Our Story &amp; Leadership</h2>
              <p className="mt-2 font-body text-body-md text-light-on-primary-container">
                Read our story and meet the people serving on our pastoral team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/our-journey" className="inline-flex items-center gap-2 rounded-full bg-light-secondary-container px-6 py-3 font-label text-label-lg text-light-on-secondary-container hover:bg-brand-gold">
                Our Journey <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/pastoral-team" className="inline-flex items-center rounded-full border border-brand-gold-bright px-6 py-3 font-label text-label-lg text-light-on-primary hover:bg-brand-maroon">
                Pastoral Team
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </>
  )
}
