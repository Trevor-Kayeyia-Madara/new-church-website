import React from 'react'
import { Calendar } from 'lucide-react'
import { homepageImages, serviceSchedule } from '../../data/homepageImages'

export default function LeadershipSection() {
  return (
    <section id="leadership" className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">

          {/* Senior Pastors Feature */}
          <article className="lg:col-span-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden grid grid-cols-1 md:grid-cols-2">
            {/* Image */}
            <div className="relative bg-light-surface-container border-b md:border-b-0 md:border-r border-light-outline-variant aspect-square md:aspect-auto overflow-hidden">
              <img 
                src={homepageImages.seniorPastors.url}
                alt={homepageImages.seniorPastors.alt}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md uppercase text-light-secondary tracking-widest">
                  Our Senior Pastors
                </span>
                <h2 className="font-headline text-title-lg text-light-primary">
                  Rev. Emmanuel & Lucy Kokonyo
                </h2>
                <div className="w-10 h-0.5 bg-brand-gold" aria-hidden="true"></div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Leading Deliverance Church Int'l Utawala with vision, compassion, and unwavering commitment to God's Word and our community's transformation.
                </p>
              </div>
              <a href="/pastoral-team" className="inline-flex items-center gap-gutter-xs text-light-primary hover:text-light-secondary transition-colors duration-state-change w-fit">
                <span className="font-label text-label-lg">Meet Our Leadership</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </article>

          {/* Service Schedule */}
          <div className="lg:col-span-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-4">
              <div>
                <span className="font-label text-label-md uppercase text-light-secondary tracking-widest">
                  Weekly Gatherings
                </span>
                <h2 className="font-headline text-headline-md text-light-primary">
                  Service Schedule
                </h2>
              </div>
              <div className="w-11 h-11 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                <Calendar size={20} aria-hidden="true" />
              </div>
            </div>

            <div className="flex flex-col divide-y divide-light-outline-variant">
              {/* Sunday Services */}
              <div className="py-4 flex flex-col gap-gutter-sm md:flex-row md:items-center md:justify-between md:gap-gutter-md lg:flex-col lg:items-stretch lg:gap-gutter-sm xl:flex-row xl:items-center xl:gap-gutter-md">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Sunday Services
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Main Sanctuary
                  </p>
                </div>
                <span className="font-mono text-sm md:text-mono-md text-light-primary font-semibold text-left md:text-right lg:text-left xl:text-right whitespace-normal md:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
                  {serviceSchedule.sundayServices.first}
                  <br/>
                  {serviceSchedule.sundayServices.second}
                </span>
              </div>

              {/* Ignite Service */}
              <div className="py-4 flex flex-col gap-gutter-sm md:flex-row md:items-center md:justify-between md:gap-gutter-md lg:flex-col lg:items-stretch lg:gap-gutter-sm xl:flex-row xl:items-center xl:gap-gutter-md">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Ignite Service
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Prayer Focused
                  </p>
                </div>
                <span className="font-mono text-sm md:text-mono-md text-light-primary font-semibold text-left md:text-right lg:text-left xl:text-right whitespace-normal md:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
                  {serviceSchedule.igniteService.day}
                  <br/>
                  {serviceSchedule.igniteService.time}
                </span>
              </div>

              {/* Micro Church Fellowships */}
              <div className="pt-4 flex flex-col gap-gutter-sm md:flex-row md:items-center md:justify-between md:gap-gutter-md lg:flex-col lg:items-stretch lg:gap-gutter-sm xl:flex-row xl:items-center xl:gap-gutter-md">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Micro Church Fellowships
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    By Zone
                  </p>
                </div>
                <span className="font-mono text-sm md:text-mono-md text-light-primary font-semibold text-left md:text-right lg:text-left xl:text-right whitespace-normal md:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
                  {serviceSchedule.microChurchFellowships.tuesday}
                  <br/>
                  {serviceSchedule.microChurchFellowships.saturday}
                  <br/>
                  {serviceSchedule.microChurchFellowships.sunday} 
                </span>
              </div>

              {/* Anchored Service */}
              <div className="pt-4 flex flex-col gap-gutter-sm md:flex-row md:items-center md:justify-between md:gap-gutter-md lg:flex-col lg:items-stretch lg:gap-gutter-sm xl:flex-row xl:items-center xl:gap-gutter-md">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Anchored Service
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Midweek Service
                  </p>
                </div>
                <span className="font-mono text-sm md:text-mono-md text-light-primary font-semibold text-left md:text-right lg:text-left xl:text-right whitespace-normal md:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
                  {serviceSchedule.anchoredService.day}
                  <br/>
                  {serviceSchedule.anchoredService.time}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
