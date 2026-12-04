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
                Welcome to Deliverance Church Int’l – Utawala. Whether you have walked with the Lord for many years or are taking your first step towards Him, there is a place for you in our family here on Utawala Road.
              </p>
              <p>
                We are a church built around one calling: to equip mankind for the mission of God. Every service, every ministry and every fellowship exists to help you know Christ deeply, grow in His Word, and carry His love into your home, your work and our nation.
              </p>
              <p>
                Come as you are — bring your family, your questions and your story. It would be my joy to welcome you personally and to pray with you. You are not a visitor here for long; you are family from the moment you step in.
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
