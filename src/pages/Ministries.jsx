import { Camera, ChevronRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import MinistryPhoto from '../components/MinistryPhoto'
import { ministries } from '../data/homepageImages'

function Ministries() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header />
      <main id="top" className="flex-1">
        <section className="border-b-4 border-brand-gold bg-light-primary-container text-light-on-primary">
          <div className="mx-auto flex max-w-7xl flex-col-reverse lg:grid lg:grid-cols-2 lg:items-center lg:gap-gutter-xl lg:px-8 lg:py-12 xl:px-page-margin xl:py-16">
            <div className="flex flex-col gap-4 px-5 py-8 md:px-6 md:py-10 lg:px-0 lg:py-0">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1 font-label text-label-md text-brand-gold-bright">
                <Link to="/" className="hover:underline">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span className="text-light-on-primary" aria-current="page">Ministries</span>
              </nav>
              <h1 className="font-display text-[32px] leading-[38px] font-bold tracking-[-0.5px] text-light-on-primary text-balance md:text-[44px] md:leading-[50px] md:tracking-[-0.5px] xl:text-[60px] xl:leading-[66px] xl:tracking-[-1px]">
                One Family, <span className="italic text-brand-gold-bright">Eleven</span> Ministries
              </h1>
              <p className="max-w-prose font-body text-[14px] leading-[22px] text-light-on-primary-container md:text-[16px] md:leading-[26px]">
                Browse the ministries and connect with the church to learn more.
              </p>
            </div>
            <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 border-b border-brand-gold/40 bg-brand-maroon p-6 text-center md:mx-6 md:aspect-video md:rounded-xl md:border md:border-brand-gold/50 lg:mx-8 lg:mb-8 xl:mx-0 xl:mb-0">
              <Camera size={24} className="text-brand-gold-bright" aria-hidden="true" />
              <span className="font-title text-title-md text-light-on-primary">Ministries Photo</span>
              <span className="font-body text-body-sm text-light-on-primary-container">Photograph to be supplied</span>
            </div>
          </div>
        </section>

        <section id="ministries" className="border-b border-light-outline-variant bg-light-surface py-10 lg:py-14 xl:py-section-lg">
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-5 md:px-page-margin md:gap-gutter-xl">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-primary xl:text-headline-lg">
                All Eleven Ministries
              </h2>
              <span className="hidden rounded-full border border-light-outline-variant bg-light-surface-container px-4 py-1.5 font-mono text-mono-md text-light-primary xl:block">
                {ministries.length} ministries
              </span>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3 lg:gap-gutter-lg">
              {ministries.map((ministry) => (
                <article
                  id={ministry.slug}
                  key={ministry.slug}
                  className="flex h-full flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest"
                >
                  <div className="hidden aspect-[16/10] overflow-hidden border-b border-light-outline-variant bg-light-surface-container xl:block">
                    <MinistryPhoto ministry={ministry} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-gutter-md p-4 md:p-5 lg:p-6">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-title text-title-sm text-light-primary xl:text-title-lg">
                        {ministry.name}
                      </h3>
                      {ministry.subtitle && (
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {ministry.subtitle}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-end border-t border-light-outline-variant pt-3">
                      <Link
                        to="/#involved"
                        aria-label={`Connect about ${ministry.name}`}
                        className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:text-light-secondary focus-visible:outline-2 focus-visible:outline-brand-gold"
                      >
                        Connect
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Ministries
