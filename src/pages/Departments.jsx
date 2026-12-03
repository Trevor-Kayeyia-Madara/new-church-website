import { Helmet } from 'react-helmet-async'
import { ArrowRight, Camera, ChevronRight, Coffee, DoorOpen, Shield, ShieldCheck, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { churchDepartments } from '../data/homepageImages'

const departmentIcons = {
  DoorOpen,
  ShieldCheck,
  Shield,
  Coffee,
  Video,
}

function DepartmentCard({ department, index }) {
  const Icon = departmentIcons[department.icon]
  const isFeatureCard = index < 3

  return (
    <article
      id={department.slug}
      className={`flex h-full flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest ${isFeatureCard ? 'xl:flex-col' : 'xl:flex-row'}`}
    >
      <div
        aria-hidden="true"
        className={`hidden items-center justify-center gap-2 border-light-outline-variant bg-light-surface-container text-light-primary xl:flex ${isFeatureCard ? 'aspect-[16/10] w-full flex-col border-b' : 'min-h-48 w-5/12 shrink-0 flex-col border-r'}`}
      >
        <Icon size={22} strokeWidth={1.8} />
        <span className="font-label text-label-sm text-light-on-surface-variant">
          {department.name}
        </span>
      </div>

      <div className={`flex flex-1 flex-col justify-between gap-gutter-md p-4 md:p-5 xl:p-6 ${isFeatureCard ? '' : 'xl:min-w-0'}`}>
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-start gap-gutter-md">
            <Icon className="mt-0.5 shrink-0 text-light-primary xl:hidden" size={22} aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="font-title text-title-sm text-light-primary xl:text-title-lg">
                {department.name}
              </h3>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant md:text-body-md">
                {department.description}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-light-outline-variant pt-3">
          <Link
            to="/ministries"
            aria-label={`Explore ministries to serve with ${department.name}`}
            className="inline-flex min-h-11 items-center gap-1 font-label text-label-md text-light-primary hover:text-light-secondary focus-visible:outline-2 focus-visible:outline-brand-gold"
          >
            Serve
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function Departments() {
  return (
    <>
      <Helmet>
        <title>Church Departments | Deliverance Church Int'l Utawala</title>
        <meta name="description" content="Meet the service teams at Deliverance Church International – Utawala, including ushering, protocol, security, hospitality, and media departments." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/departments" />
        <meta property="og:title" content="Church Departments | Deliverance Church Int'l Utawala" />
        <meta property="og:description" content="Meet the teams who welcome people, support our services, and help care for the church." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/departments" />
      </Helmet>
      <div className="flex min-h-screen flex-col bg-light-surface font-body text-light-on-surface antialiased">
        <Header />
        <main id="top" className="flex-1">
          <section className="border-b-4 border-brand-gold bg-light-primary-container text-light-on-primary">
          <div className="mx-auto flex max-w-7xl flex-col-reverse gap-gutter-lg px-5 py-8 md:px-6 md:py-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-gutter-xl lg:px-8 lg:py-12 xl:px-page-margin xl:py-16">
            <div className="flex flex-col gap-gutter-md">
              <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-label text-label-md text-brand-gold-bright">
                <Link to="/" className="hover:underline">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span className="text-light-on-primary" aria-current="page">Departments</span>
              </nav>
              <h1 className="font-display text-[32px] leading-[38px] font-bold tracking-[-0.5px] text-balance text-light-on-primary md:text-[44px] md:leading-[50px] xl:text-[60px] xl:leading-[66px] xl:tracking-[-1px]">
                Church <span className="italic text-brand-gold-bright">Departments</span>
              </h1>
              <p className="max-w-prose font-body text-body-md text-light-on-primary-container md:text-body-lg">
                Meet the teams who welcome people, support our services, and help care for the church.
              </p>
            </div>

            <div className="flex aspect-[4/3] flex-col items-center justify-center gap-gutter-sm border-b border-brand-gold/40 bg-brand-maroon p-6 text-center md:aspect-video md:rounded-xl md:border md:border-brand-gold/50 lg:aspect-[16/9]">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brand-gold/60 text-brand-gold-bright">
                <Camera size={24} aria-hidden="true" />
              </span>
              <span className="font-title text-title-md text-light-on-primary">Service Teams</span>
            </div>
          </div>
        </section>

        <section id="departments" className="border-b border-light-outline-variant bg-light-surface py-10 md:py-12 lg:py-14 xl:py-section-lg">
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-5 md:px-6 lg:px-8 xl:gap-gutter-xl xl:px-page-margin">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md">
              <div className="flex max-w-2xl flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">Service Teams</span>
                <h2 className="font-headline text-headline-lg-mobile text-light-primary md:text-headline-md xl:text-headline-lg">
                  Serving Our Church Together
                </h2>
              </div>
              <span className="hidden rounded-full border border-light-outline-variant bg-light-surface-container px-4 py-1.5 font-mono text-mono-md text-light-primary xl:block">
                {churchDepartments.length} Service Departments
              </span>
            </div>

            <div className="grid grid-cols-1 gap-gutter-sm md:grid-cols-2 md:gap-gutter-md lg:grid-cols-6 lg:gap-gutter-lg">
              {churchDepartments.map((department, index) => (
                <div
                  key={department.slug}
                  className={
                    index < 3
                      ? 'lg:col-span-2'
                      : index === churchDepartments.length - 1
                        ? 'md:col-span-2 lg:col-span-3'
                        : 'lg:col-span-3'
                  }
                >
                  <DepartmentCard department={department} index={index} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="serve" className="bg-light-surface-container-low py-8 md:py-10 xl:py-section">
          <div className="mx-auto max-w-7xl px-5 md:px-6 lg:px-8 xl:px-page-margin">
            <div className="flex flex-col gap-gutter-lg rounded-xl bg-light-primary-container p-6 text-light-on-primary md:p-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-9 xl:px-12">
              <div className="flex max-w-xl flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase tracking-widest text-brand-gold-bright">Volunteer &amp; Serve</span>
                <h2 className="font-headline text-headline-md">Join a Church Department</h2>
                <p className="font-body text-body-md text-light-on-primary-container">
                  Interested in serving? Learn more about the ways you can take part in church life.
                </p>
              </div>
              <Link
                to="/ministries"
                className="inline-flex min-h-12 items-center justify-center gap-gutter-xs self-start rounded-full bg-light-secondary-container px-6 py-3 font-label text-label-lg text-light-on-secondary-container transition-colors hover:bg-brand-gold lg:self-center"
              >
                Volunteer Now
                <ArrowRight size={18} aria-hidden="true" />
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
