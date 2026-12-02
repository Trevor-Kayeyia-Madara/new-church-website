import { Calendar, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { upcomingEvent } from '../data/homepageImages'

export default function UpcomingEvent() {
  if (upcomingEvent.isPlaceholder) {
    return (
      <div className="bg-surface rounded-xl p-4 sm:p-6 md:p-8 h-[40vh] md:h-[50vh] lg:h-[55vh] flex flex-col justify-between">
        <div>
          <h2 className="text-primary-dark text-lg md:text-2xl font-bold mb-6">Upcoming Event</h2>
          <div className="text-center py-8 text-primary">
            <p className="text-xs md:text-sm">No upcoming events scheduled at this time.</p>
            <p className="text-xs mt-2">Check back soon for updates.</p>
          </div>
        </div>
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-light transition-colors mt-4"
        >
          View All Events
          <ChevronRight size={20} aria-hidden="true" />
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-xl p-4 sm:p-6 md:p-8 h-[40vh] md:h-[50vh] lg:h-[55vh] flex flex-col justify-between">
      <div>
        <h2 className="text-primary-dark text-lg md:text-2xl font-bold mb-6">Upcoming Event</h2>
        <div className="flex gap-4 mb-4">
          <div className="bg-accent rounded-lg p-3 md:p-4 text-center min-w-[70px] md:min-w-[80px]">
            <Calendar size={24} className="text-primary-dark mx-auto mb-1" aria-hidden="true" />
            <span className="block text-primary-dark font-bold text-base md:text-lg">{upcomingEvent.date}</span>
          </div>
          <div className="flex-1">
            <h3 className="text-primary-dark font-bold text-base md:text-lg mb-1">{upcomingEvent.title}</h3>
            <p className="text-primary text-xs md:text-sm">{upcomingEvent.description}</p>
          </div>
        </div>
      </div>
      <Link
        to="/events"
        className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-light transition-colors"
      >
        View All Events
        <ChevronRight size={20} aria-hidden="true" />
      </Link>
    </div>
  )
}
