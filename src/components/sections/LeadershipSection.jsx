import React from 'react'
import { homepageImages } from '../../data/homepageImages'

export default function LeadershipSection() {
  return (
    <section id="leadership" className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin">
        <article className="grid grid-cols-1 overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest md:grid-cols-5">
          <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container md:col-span-2 md:aspect-auto">
            <img
                src={homepageImages.seniorPastors.url}
                alt={homepageImages.seniorPastors.alt}
                className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-gutter-md p-6 sm:p-8 md:col-span-3 lg:p-10">
            <h2 className="font-headline text-headline-md text-light-primary text-balance">
              A welcome from our Senior Pastors
            </h2>
            <div className="h-0.5 w-10 bg-brand-gold" aria-hidden="true" />
            <div className="flex max-w-prose flex-col gap-gutter-md font-body text-body-lg text-light-on-surface-variant">
              <p>
                Dear friend, whether you’re visiting for the first time, returning after a while, or still exploring faith, we’re so glad you’re here. You don’t need to have everything figured out before you come. Come as you are.
              </p>
              <p>
                As your pastors, our prayer is that you’ll encounter Jesus, find strength for everyday life, and discover a family that will walk with you, pray with you, and celebrate with you. There’s a place for you here, and we’d love to welcome you in person.
              </p>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              With love and prayer,<br />
              <span className="font-semibold text-light-primary">Rev. Emmanuel &amp; Lucy Kokonyo</span>
            </p>
            <a href="/pastoral-team" className="inline-flex w-fit items-center gap-gutter-xs text-light-primary transition-colors duration-state-change hover:text-light-secondary">
              <span className="font-label text-label-lg">Meet Our Leadership</span>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
