import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ministries } from '../../data/homepageImages'
import MinistryPhoto from '../MinistryPhoto'

export default function MinistriesSection() {
  return (
    <section id="ministries" className="bg-light-surface py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-secondary tracking-widest">
                Our Ministries
              </span>
              <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-light-primary text-light-on-primary">
                <span className="font-label text-label-sm font-semibold">{ministries.length}</span>
              </span>
            </div>
            <h2 className="font-headline text-headline-lg text-light-primary">
              One Family, Eleven Ministries
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Browse the ministries and connect with the church to learn more.
            </p>
          </div>
          <a href="#involved" className="inline-flex items-center gap-gutter-xs text-light-primary hover:text-light-secondary transition-colors duration-state-change shrink-0 w-fit lg:w-auto">
            <span className="font-label text-label-lg">Connect With a Ministry</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        {/* Ministries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {ministries.map((ministry) => (
            <article 
              id={ministry.slug}
              key={ministry.slug}
              className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow duration-state-change"
            >
              {/* Image */}
              <div className="aspect-video bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                <MinistryPhoto ministry={ministry} className="h-full w-full object-cover" />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col justify-between gap-gutter-sm flex-1">
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-primary">
                    {ministry.name}
                  </h3>
                  {ministry.subtitle && (
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {ministry.subtitle}
                    </p>
                  )}
                </div>
                <Link
                  to={`/ministries#${ministry.slug}`}
                  aria-label={`Learn more about ${ministry.name}`}
                  className="inline-flex items-center gap-1 text-light-secondary hover:text-light-primary transition-colors w-fit"
                >
                  <span className="font-label text-label-md">Learn More</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
