import { Anchor, ArrowRight, CalendarDays, Flame, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceSchedule } from '../../data/homepageImages'

const weeklyGatherings = [
    {
      title: 'Sunday Services',
      cadence: 'Every Sunday',
      icon: CalendarDays,
      details: [
        `First service · ${serviceSchedule.sundayServices.first}`,
        `Second service · ${serviceSchedule.sundayServices.second}`,
      ],
    },
    {
      title: 'Ignite Service',
      cadence: serviceSchedule.igniteService.day,
      icon: Flame,
      details: [serviceSchedule.igniteService.time],
    },
    {
      title: 'Anchored Service',
      cadence: serviceSchedule.anchoredService.day,
      icon: Anchor,
      details: [serviceSchedule.anchoredService.time],
    },
    {
      title: 'Micro Church Fellowships',
      cadence: 'Weekly',
      icon: Users,
      details: [
        `Tuesday · ${serviceSchedule.microChurchFellowships.tuesday}`,
        `Saturday · ${serviceSchedule.microChurchFellowships.saturday}`,
        `Sunday · ${serviceSchedule.microChurchFellowships.sunday}`,
      ],
    }
]

export default function EventsSection({ showAllLink = true }) {

  return (
    <section id="events" className="border-b border-light-outline-variant bg-light-surface py-10 md:py-14 xl:py-section-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-5 md:px-6 lg:px-8 xl:gap-gutter-xl xl:px-page-margin">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
            Gather Together
          </span>
          <div className="flex flex-col gap-gutter-md lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile text-light-primary md:text-headline-lg">
                Weekly Services &amp; Fellowships
              </h2>
              <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
                Regular gathering times for worship, prayer, and fellowship.
              </p>
            </div>
            {showAllLink && (
              <Link
                to="/events"
                className="inline-flex min-h-11 w-fit items-center gap-gutter-xs font-label text-label-lg text-light-primary transition-colors hover:text-light-secondary"
              >
                Event details
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 xl:grid-cols-4">
          {weeklyGatherings.map(({ title, cadence, icon: Icon, details }) => (
            <article
              key={title}
              className="flex h-full flex-col gap-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 md:p-6"
            >
              <div className="flex items-center gap-gutter-md">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-secondary-container text-light-on-secondary-container">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-label text-label-sm uppercase tracking-wide text-light-secondary">{cadence}</p>
                  <h3 className="font-title text-title-md text-light-primary">{title}</h3>
                </div>
              </div>
              <ul className="space-y-2 border-t border-light-outline-variant pt-3 font-body text-body-sm text-light-on-surface-variant">
                {details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
