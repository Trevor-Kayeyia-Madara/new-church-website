import { Book, Users, Sprout } from 'lucide-react'
import { coreValues } from '../data/homepageImages'

export default function CoreValues() {
  const iconMap = {
    Book,
    Users,
    Sprout,
  }

  return (
    <section className="bg-surface py-8 md:py-12 lg:py-16">
      <div className="w-full px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {coreValues.map((value, index) => {
            const Icon = iconMap[value.icon]
            return (
              <div
                key={index}
                className="flex items-start md:items-center gap-4"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                  <Icon size={22} className="text-primary md:size-24" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="text-primary-dark font-bold text-base md:text-lg">{value.title}</h3>
                  <p className="text-primary text-xs md:text-sm">{value.description}</p>
                </div>
                {index < coreValues.length - 1 && (
                  <div className="hidden lg:block w-px h-12 bg-accent/30 mx-4" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
