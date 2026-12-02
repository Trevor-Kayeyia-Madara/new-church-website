import React from 'react'
import { Heart, Handshake, Zap } from 'lucide-react'

export default function InvolvementSection() {
  const involvementAreas = [
    {
      icon: Heart,
      title: 'Prayer Ministry',
      description: 'Join our prayer teams interceding for the church, nation, and world. Weekly prayer nights and special prayer missions.',
      cta: 'Join Prayer Team',
      highlight: 'brand-gold'
    },
    {
      icon: Zap,
      title: 'Giving & Support',
      description: 'Support the vision of DCI Utawala through generous giving. Online giving, mobile giving, and special offerings available.',
      cta: 'Give Now',
      highlight: 'brand-maroon'
    },
    {
      icon: Handshake,
      title: 'Volunteer & Serve',
      description: 'Find your calling in one of our many service departments. Help us create an atmosphere of excellence and hospitality.',
      cta: 'Explore Opportunities',
      highlight: 'light-secondary'
    }
  ]

  return (
    <section id="involved" className="bg-light-surface-container-lowest py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">

        {/* Header */}
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md uppercase text-light-secondary tracking-widest">
            Your Next Step
          </span>
          <h2 className="font-headline text-headline-lg text-light-primary">
            Get Involved at DCI Utawala
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Everyone has a role to play in God's kingdom. Discover how you can contribute your gifts and 
            talents to advance the mission of our church.
          </p>
        </div>

        {/* Involvement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {involvementAreas.map((area, idx) => {
            const Icon = area.icon
            return (
              <div 
                key={idx}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow duration-state-change group"
              >
                {/* Icon Header */}
                <div className="h-32 bg-gradient-to-br from-light-secondary-container to-light-surface-container flex items-center justify-center group-hover:from-light-secondary-container/90 group-hover:to-light-surface-container/90 transition-all duration-state-change">
                  <div className="w-16 h-16 rounded-full bg-light-surface flex items-center justify-center shadow-sm">
                    <Icon size={32} className="text-light-primary" aria-hidden="true" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between gap-gutter-md flex-1">
                  <div className="flex flex-col gap-gutter-sm">
                    <h3 className="font-headline text-headline-sm text-light-primary">
                      {area.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {area.description}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <a 
                    href="#"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-state-change ease-state-change font-label text-label-lg w-full"
                  >
                    {area.cta}
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {/* Contact Section */}
        <div className="rounded-xl bg-gradient-to-r from-light-primary-container/50 to-light-secondary-container/50 border border-light-outline-variant p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-md text-light-primary">
              Have Questions?
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-xl">
              Our pastoral team is available to discuss how you can best serve and grow in your faith 
              journey with us.
            </p>
          </div>
          <a 
            href="mailto:contact@dciutawala.org"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-light-primary text-light-on-primary hover:shadow-lg transition-shadow duration-state-change font-label text-label-lg shrink-0 whitespace-nowrap"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}
