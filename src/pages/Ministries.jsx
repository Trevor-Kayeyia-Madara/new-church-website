import { Helmet } from 'react-helmet-async'
import { Camera, ChevronRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import MinistryPhoto from '../components/MinistryPhoto'
import { fellowships, ministries } from '../data/homepageImages'

function DirectoryGroup({ id, items, title, groupType }) {
  const pluralType = groupType === 'fellowship' ? 'fellowships' : 'ministries'

  return (
    <section id={id} className="scroll-mt-24 flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md">
        <h2 className="font-headline text-headline-lg-mobile text-light-primary md:text-headline-md xl:text-headline-lg">
          {title}
        </h2>
        <span className="hidden rounded-full border border-light-outline-variant bg-light-surface-container px-4 py-1.5 font-mono text-mono-md text-light-primary xl:block">
          {items.length} {pluralType}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2 sm:gap-gutter-md lg:grid-cols-3 lg:gap-gutter-lg">
        {items.map((group) => (
          <article
            id={group.slug}
            key={group.slug}
            className="flex h-full flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest"
          >
            <div className="hidden aspect-[16/10] overflow-hidden border-b border-light-outline-variant bg-light-surface-container xl:block">
              <MinistryPhoto ministry={group} groupType={groupType} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-gutter-md p-4 lg:p-5 xl:p-6">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-title text-title-sm text-light-primary xl:text-title-lg">
                  {group.name}
                </h3>
                {group.subtitle && (
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {group.subtitle}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-end border-t border-light-outline-variant pt-2">
                <Link
                  to="/#involved"
                  aria-label={`Connect about ${group.name}`}
                  className="inline-flex min-h-11 items-center gap-1 font-label text-label-md text-light-primary hover:text-light-secondary focus-visible:outline-2 focus-visible:outline-brand-gold"
                >
                  Connect
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Ministries() {
  return (
    <>
      <Helmet>
        <title>Ministries & Fellowships | Deliverance Church Int'l Utawala</title>
        <meta name="description" content="Explore the ministries and fellowships at Deliverance Church International – Utawala, including men's, women's, children, youth, music, and service ministries." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/ministries" />
        <meta property="og:title" content="Ministries & Fellowships | Deliverance Church Int'l Utawala" />
        <meta property="og:description" content="Explore the ministries and fellowships where we gather, serve, and grow in faith together." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/ministries" />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
        <Header />
        <main id="top" className="flex-1">
          <section className="border-b-4 border-brand-gold bg-light-primary-container text-light-on-primary">
          <div className="mx-auto flex max-w-7xl flex-col-reverse lg:grid lg:grid-cols-2 lg:items-center lg:gap-gutter-xl lg:px-8 lg:py-12 xl:px-page-margin xl:py-16">
            <div className="flex flex-col gap-4 px-5 py-8 md:px-6 md:py-10 lg:px-0 lg:py-0">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1 font-label text-label-md text-brand-gold-bright">
                <Link to="/" className="hover:underline">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span className="text-light-on-primary" aria-current="page">Ministries &amp; Fellowships</span>
              </nav>
              <h1 className="font-display text-[32px] leading-[38px] font-bold tracking-[-0.5px] text-light-on-primary text-balance md:text-[44px] md:leading-[50px] md:tracking-[-0.5px] xl:text-[60px] xl:leading-[66px] xl:tracking-[-1px]">
                Ministries <span className="italic text-brand-gold-bright">&amp; Fellowships</span>
              </h1>
              <p className="max-w-prose font-body text-[14px] leading-[22px] text-light-on-primary-container md:text-[16px] md:leading-[26px]">
                Meet the groups where we gather, serve, and grow in faith together.
              </p>
            </div>
            <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 border-b border-brand-gold/40 bg-brand-maroon p-6 text-center md:mx-6 md:aspect-video md:rounded-xl md:border md:border-brand-gold/50 lg:mx-8 lg:mb-8 xl:mx-0 xl:mb-0">
              <Camera size={24} className="text-brand-gold-bright" aria-hidden="true" />
              <span className="font-title text-title-md text-light-on-primary">Ministries &amp; Fellowships Photo</span>
              <span className="font-body text-body-sm text-light-on-primary-container">Photograph to be supplied</span>
            </div>
          </div>
        </section>

        <section className="border-b border-light-outline-variant bg-light-surface py-10 md:py-12 lg:py-14 xl:py-section-lg">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:gap-12 md:px-6 lg:px-8 xl:gap-16 xl:px-page-margin">
            <DirectoryGroup id="ministries" items={ministries} title="Our Ministries" groupType="ministry" />
            <DirectoryGroup id="fellowships" items={fellowships} title="Our Fellowships" groupType="fellowship" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </>
  )
}

export default Ministries
