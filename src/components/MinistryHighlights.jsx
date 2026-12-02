import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import MinistryCard from './MinistryCard'
import { ministries } from '../data/homepageImages'

export default function MinistryHighlights() {
  return (
    <section className="py-16">
      <div className="w-full px-6 md:px-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-extrabold text-primary-dark">Our Ministries</h2>
          <Link
            to="/ministries"
            className="flex items-center gap-2 text-primary font-bold hover:text-primary-light transition-colors"
          >
            View All Ministries
            <ChevronRight size={20} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-5">
          {ministries.map((ministry) => (
            <MinistryCard key={ministry.slug} ministry={ministry} />
          ))}
        </div>
      </div>
    </section>
  )
}
