import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Users, Shield, Sprout, Baby, Music } from 'lucide-react'

const iconMap = {
  Users,
  Shield,
  Sprout,
  Baby,
  Music,
}

export default function MinistryCard({ ministry }) {
  const Icon = iconMap[ministry.icon] || Users

  return (
    <Link
      to={`/ministries/${ministry.slug}`}
      className="group bg-primary rounded-xl overflow-hidden flex flex-col h-[50vh] sm:h-[45vh] md:h-[50vh] lg:h-[55vh] transition-all duration-200 hover:-translate-y-px hover:shadow-lg"
    >
      {ministry.url && (
        <img
          src={ministry.url}
          alt={ministry.name}
          className="w-full h-1/2 object-cover"
        />
      )}
      <div className="flex-1 p-4 sm:p-5 md:p-6 flex flex-col items-center justify-center text-center">
        <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-accent/20 flex items-center justify-center mb-2 sm:mb-3 md:mb-4">
          <Icon size={24} className="text-accent" aria-hidden="true" />
        </div>
        <h3 className="text-white font-bold text-base sm:text-lg mb-1">{ministry.name}</h3>
        {ministry.subtitle && (
          <p className="text-accent text-xs sm:text-sm">{ministry.subtitle}</p>
        )}
        <ChevronRight
          size={18}
          className="text-accent mt-2 sm:mt-3 md:mt-4 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-hidden="true"
        />
      </div>
    </Link>
  )
}
