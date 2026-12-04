import { Camera, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AboutHero({ title, emphasis, ending, description, photoLabel, image }) {
  return (
    <section className="border-b-4 border-brand-gold bg-light-primary-container text-light-on-primary">
      <div className="mx-auto flex max-w-7xl flex-col-reverse gap-0 md:grid md:grid-cols-2 md:items-center md:gap-8 md:px-page-margin md:py-16">
        <div className="flex flex-col gap-4 px-5 py-8 md:px-0 md:py-0">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 font-label text-label-md text-brand-gold-bright">
            <Link to="/" className="hover:underline">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span>About</span>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-light-on-primary" aria-current="page">{title}</span>
          </nav>
          <h1 className="font-display text-[32px] leading-9.5 font-bold tracking-[-0.5px] text-light-on-primary text-balance md:text-[60px] md:leading-[66px] md:tracking-[-1px]">
            Our <span className="italic text-brand-gold-bright">{emphasis}</span> {ending}
          </h1>
          <p className="max-w-prose font-body text-[14px] leading-[22px] text-light-on-primary-container md:text-[16px] md:leading-[26px]">
            {description}
          </p>
        </div>
        {image ? (
          <img
            src={image}
            alt={photoLabel}
            className="aspect-[4/3] w-full border-b border-brand-gold/40 object-cover object-top md:aspect-video md:rounded-xl md:border md:border-brand-gold/50"
          />
        ) : (
          <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 border-b border-brand-gold/40 bg-brand-maroon p-6 text-center md:aspect-video md:rounded-xl md:border md:border-brand-gold/50">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brand-gold/60 text-brand-gold-bright">
              <Camera size={24} aria-hidden="true" />
            </span>
            <span className="font-title text-title-md text-light-on-primary">{photoLabel}</span>
            <span className="font-body text-body-sm text-light-on-primary-container">Photograph to be supplied</span>
          </div>
        )}
      </div>
    </section>
  )
}
