import React from 'react'
import { Play, UserPlus } from 'lucide-react'
import { homepageImages } from '../../data/homepageImages'

export default function HeroSection() {
  return (
    <section className="bg-light-primary-container text-light-on-primary border-b-4 border-brand-gold">
      <div className="max-w-7xl mx-auto px-page-margin py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Editorial Welcome & Actions */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="h-px w-10 bg-brand-gold-bright" aria-hidden="true"></span>
              <span className="font-label text-label-md uppercase text-brand-gold-bright tracking-widest">
                Utawala • Nairobi, Kenya
              </span>
            </div>

            <h1 className="font-display text-display-lg text-light-on-primary text-balance">
              A Place to Belong, <span className="italic text-brand-gold-bright">Grow</span>, and Serve.
            </h1>

            <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
              Join a vibrant, Christ-centered international church family welcoming every generation into 
              worship, fellowship, discipleship, and purposeful service to God and our community.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              {/* Watch Live Service Button */}
              <a
                href="#sermons"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:bg-brand-gold transition-colors duration-state-change ease-state-change"
              >
                <Play size={20} aria-hidden="true" />
                <span className="font-label text-label-lg">Watch Live Service</span>
              </a>

              {/* Plan Your Visit Button */}
              <a
                href="#ministries"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded-full border border-brand-gold-bright text-light-on-primary hover:bg-light-primary transition-colors duration-state-change ease-state-change"
              >
                <UserPlus size={20} aria-hidden="true" />
                <span className="font-label text-label-lg">Plan Your Visit</span>
              </a>
            </div>

            <div className="pt-4 border-t border-brand-maroon flex items-center gap-gutter-md">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-gold-bright shrink-0" aria-hidden="true"></span>
              <span className="font-body text-body-sm text-light-on-primary-container">
                Sundays: 6:30 AM & 9:30 AM • Fridays Ignite: 6:30 PM
              </span>
            </div>
          </div>

          {/* Right Image-Led Composition */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            {/* Main Hero Image */}
            <div className="rounded-xl overflow-hidden bg-brand-maroon border border-brand-gold/50 aspect-video flex flex-col items-center justify-center relative group">
              <img 
                src={homepageImages.hero.slide1.url} 
                alt={homepageImages.hero.slide1.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
            </div>

            {/* Secondary Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {/* Fellowship Photo Card */}
              <div className="rounded-lg bg-brand-maroon border border-brand-gold/40 p-4 flex items-center gap-gutter-md">
                <div className="w-12 h-12 rounded-md bg-light-primary-container border border-brand-gold/40 flex items-center justify-center text-brand-gold-bright shrink-0">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 11a3 3 0 11-6 0 3 3 0 016 0zm0 0a3 3 0 113 3 3 3 0 01-3-3zm0 0a3 3 0 113-3 3 3 0 01-3 3z"/>
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-sm text-light-on-primary">
                    Community & Fellowship
                  </span>
                  <span className="font-body text-body-sm text-light-on-primary-container">
                    Growing together in faith
                  </span>
                </div>
              </div>

              {/* Next Gathering Card */}
              <div className="rounded-lg bg-light-surface-container-lowest text-light-on-surface p-4 border-l-4 border-brand-gold flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm uppercase text-light-secondary">
                    Next Gathering
                  </span>
                  <span className="font-title text-title-sm text-light-primary">
                    Sunday 9:30 AM
                  </span>
                </div>
                <svg className="w-6 h-6 text-light-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
