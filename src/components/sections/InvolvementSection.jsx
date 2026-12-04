import React from 'react'
import SocialLinks from '../SocialLinks'
export default function InvolvementSection() {
  const involvementAreas = [
    {
      title: 'Prayer Ministry',
      description: 'Pray with us for the church, our nation, and the world.',
      cta: 'Join Prayer Team',
    },
    {
      title: 'Giving & Support',
      description: 'Support the work of the church through giving.',
      cta: 'Give Now',
    },
    {
      title: 'Volunteer & Serve',
      description: 'Serve with a team and help care for our church family and visitors.',
      cta: 'Explore Opportunities',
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
            There are many ways to take part in church life. Join us in prayer, give, or serve
            alongside one of our teams.
          </p>
        </div>

        {/* Involvement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {involvementAreas.map((area) => (
              <div 
                key={area.title}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow duration-state-change"
              >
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
          ))}
        </div>

        {/* Contact Section */}
        <div className="rounded-xl bg-gradient-to-r from-light-primary-container/50 to-light-secondary-container/50 border border-light-outline-variant p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-headline-md text-light-primary">
              Have Questions?
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-xl">
              Get in touch with our pastoral team to learn more about church life and ways to serve.
            </p>
          </div>
          <a 
            href="mailto:contact@dciutawala.org"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-light-primary text-light-on-primary hover:shadow-lg transition-shadow duration-state-change font-label text-label-lg shrink-0 whitespace-nowrap"
          >
            Contact Us
          </a>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <h3 className="font-headline text-headline-md text-light-primary">Stay Connected With Us</h3>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
            Follow us for church updates, sermons, worship sessions and community activities.
          </p>
          <SocialLinks showLabels directoryLabel="Explore all our social channels" />
        </div>
      </div>
    </section>
  )
}
