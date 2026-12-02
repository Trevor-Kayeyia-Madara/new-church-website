import { Play, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { homepageImages } from '../data/homepageImages'

export default function LatestSermon() {
  const sermon = homepageImages.latestSermon

  return (
    <div className="bg-surface rounded-xl p-4 sm:p-6 md:p-8 h-[40vh] md:h-[50vh] lg:h-[55vh] flex flex-col justify-between">
      <div>
        <h2 className="text-primary-dark text-lg md:text-2xl font-bold mb-6">Latest Sermon</h2>
        <div className="relative mb-4 group cursor-pointer">
          <img
            src={sermon.url}
            alt={sermon.alt}
            className="w-full h-24 md:h-28 object-cover rounded-lg"
          />
          <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center group-hover:bg-black/50 transition-colors">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent flex items-center justify-center">
              <Play size={24} className="text-primary-dark ml-1 md:size-32" aria-hidden="true" />
            </div>
          </div>
        </div>
        <h3 className="text-primary-dark font-bold text-base md:text-lg mb-2">{sermon.title}</h3>
        <div className="flex items-center gap-4 text-xs md:text-sm text-primary mb-4">
          <span>{sermon.date}</span>
          {sermon.duration && <span>• {sermon.duration}</span>}
        </div>
      </div>
      <Link
        to="/sermons"
        className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-light transition-colors"
      >
        Browse All Sermons
        <ChevronRight size={20} aria-hidden="true" />
      </Link>
    </div>
  )
}
