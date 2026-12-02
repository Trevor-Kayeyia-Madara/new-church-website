import React from 'react'
import { Calendar, ArrowRight } from 'lucide-react'

export default function EventsSection() {
  const upcomingEvents = [
    {
      date: 'Dec 15',
      title: 'Sunday Service',
      description: 'Join us for worship and fellowship',
      time: '9:30 AM'
    },
    {
      date: 'Dec 20',
      title: 'Micro Church Fellowship',
      description: 'Community gathering and prayer',
      time: '6:30 PM'
    },
    {
      date: 'Dec 25',
      title: 'Christmas Celebration',
      description: 'Special service celebrating Christ\'s birth',
      time: 'TBA'
    }
  ]

  return (
    <section id="events" className="bg-light-surface py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md uppercase text-light-secondary tracking-widest">
              Coming Up
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary">
              Upcoming Events
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Mark your calendar for these important gatherings and special services.
            </p>
          </div>
          <a href="#involved" className="inline-flex items-center gap-gutter-xs text-light-primary hover:text-light-secondary transition-colors duration-state-change shrink-0 w-fit lg:w-auto">
            <span className="font-label text-label-lg">View Full Calendar</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {upcomingEvents.map((event, idx) => (
            <article 
              key={idx}
              className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-gutter-md hover:shadow-lg transition-shadow duration-state-change"
            >
              {/* Date Badge */}
              <div className="flex items-center gap-gutter-sm">
                <div className="w-14 h-14 rounded-lg bg-light-secondary-container text-light-on-secondary-container flex flex-col items-center justify-center">
                  <Calendar size={20} aria-hidden="true" />
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">
                    {event.date}
                  </span>
                  <span className="font-title text-title-sm text-light-primary block">
                    {event.time}
                  </span>
                </div>
              </div>

              {/* Event Details */}
              <div className="flex flex-col gap-gutter-xs flex-1">
                <h3 className="font-title text-title-md text-light-primary">
                  {event.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {event.description}
                </p>
              </div>

              {/* CTA */}
              <a 
                href="#involved"
                className="inline-flex items-center gap-1 text-light-secondary hover:text-light-primary transition-colors w-fit"
              >
                <span className="font-label text-label-md">Learn More</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
