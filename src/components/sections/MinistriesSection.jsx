import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { fellowships, ministries } from '../../data/homepageImages'
import MinistryPhoto from '../MinistryPhoto'

export default function MinistriesSection() {
  const groups = [
    { title: 'Ministries', items: ministries, groupType: 'ministry' },
    { title: 'Fellowships', items: fellowships, groupType: 'fellowship' },
  ]

  return (
    <section id="ministries" className="bg-light-surface py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-8 xl:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-primary">
              Ministries &amp; Fellowships
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Browse {ministries.length} ministries and {fellowships.length} fellowships, then connect with the church to learn more.
            </p>
          </div>
          <a href="#involved" className="inline-flex items-center gap-gutter-xs text-light-primary hover:text-light-secondary transition-colors duration-state-change shrink-0 w-fit lg:w-auto">
            <span className="font-label text-label-lg">Connect With a Ministry or Fellowship</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col gap-gutter-xl">
          {groups.map(({ title, items, groupType }) => (
            <div key={title} className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm text-light-primary">{title}</h3>
              <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4 lg:gap-gutter-lg">
                {items.map((group) => (
                  <article
                    id={group.slug}
                    key={group.slug}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow duration-state-change"
                  >
                    <div className="aspect-video bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
                      <MinistryPhoto ministry={group} groupType={groupType} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-4 md:p-5 flex flex-col justify-between gap-gutter-sm flex-1">
                      <div className="flex flex-col gap-1">
                        <h4 className="font-title text-title-md text-light-primary">{group.name}</h4>
                        {group.subtitle && (
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {group.subtitle}
                          </p>
                        )}
                      </div>
                      <Link
                        to={`/ministries#${group.slug}`}
                        aria-label={`Learn more about ${group.name}`}
                        className="inline-flex min-h-11 items-center gap-1 text-light-secondary hover:text-light-primary transition-colors w-fit"
                      >
                        <span className="font-label text-label-md">Learn More</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
