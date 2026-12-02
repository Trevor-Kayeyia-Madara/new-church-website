import React from 'react'
import { BookOpen, Users, Sprout } from 'lucide-react'

export default function IdentitySection() {
  const values = [
    {
      icon: BookOpen,
      title: 'Worship',
      description: 'Encountering God together in spirit, truth, and the Word.'
    },
    {
      icon: Users,
      title: 'Fellowship',
      description: 'Growing together in genuine community and care.'
    },
    {
      icon: Sprout,
      title: 'Discipleship',
      description: 'Equipping believers to serve God and transform society.'
    }
  ]

  return (
    <section id="identity" className="bg-light-surface py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Content */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-light-secondary tracking-widest">
              Church Identity
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary text-balance">
              Rooted in Christ, Welcoming Every Generation.
            </h2>
            <div className="w-16 h-0.5 bg-brand-gold" aria-hidden="true"></div>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Deliverance Church International – Utawala is a vibrant, Christ-centered community 
              committed to knowing God, raising disciples, and serving our community with love, 
              excellence, and transforming power.
            </p>
          </div>

          {/* Right Values Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <article 
                  key={index}
                  className="pt-6 border-t-2 flex flex-col gap-gutter-sm"
                  style={{
                    borderTopColor: index === 1 ? '#D4941A' : '#6B0F1A'
                  }}
                >
                  <Icon size={28} className="text-light-secondary" aria-hidden="true" />
                  <h3 className="font-title text-title-lg text-light-primary">
                    {value.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {value.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
