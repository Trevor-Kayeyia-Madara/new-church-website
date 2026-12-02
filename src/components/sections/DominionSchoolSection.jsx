import React from 'react'
import { BookOpen, ArrowRight } from 'lucide-react'

export default function DominionSchoolSection() {
  const programmes = [
    { name: 'Early Childhood', level: 'Nursery to Prep' },
    { name: 'Primary School', level: 'Grade 1 - 6' },
    { name: 'Secondary School', level: 'Form 1 - 4' }
  ]

  return (
    <section id="dominion" className="bg-light-tertiary-container py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">

          {/* Image Placeholder */}
          <div className="lg:col-span-6 rounded-xl bg-light-surface-container-lowest border border-brand-gold/40 aspect-video flex flex-col items-center justify-center p-8 text-center gap-gutter-md">
            <div className="w-14 h-14 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
              <BookOpen size={28} aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-primary">
                Dominion Educational Center
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                School Campus Photo Placeholder
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-light-secondary tracking-widest">
              Institutional Excellence
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary text-balance">
              Dominion Educational Center
            </h2>
            <p className="font-body text-body-lg text-light-on-tertiary-container text-pretty">
              A Christ-centered school under Deliverance Church International – Utawala, dedicated to 
              holistic education, character formation, and academic excellence that transforms young minds 
              and prepares leaders for tomorrow.
            </p>

            {/* Programmes Grid */}
            <div className="grid grid-cols-3 gap-gutter-md py-2">
              {programmes.map((prog, idx) => (
                <div key={idx} className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4">
                  <h3 className="font-title text-title-sm text-light-primary">
                    {prog.name}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {prog.level}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <a 
                href="#involved"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Explore the School</span>
              </a>
              <a href="#involved" className="inline-flex items-center gap-gutter-xs text-light-primary hover:text-light-secondary transition-colors duration-state-change">
                <span className="font-label text-label-lg">Admissions Inquiry</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
