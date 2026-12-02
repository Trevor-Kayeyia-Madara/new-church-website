import { HandHeart, Heart, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { actionPanels } from '../data/homepageImages'

export default function HomepageActionPanels() {
  const iconMap = {
    HandHeart,
    Heart,
    Users,
  }

  return (
    <section className="bg-primary py-12">
      <div className="w-full px-6 md:px-12">
        <div className="grid grid-cols-1 grid-cols-3 gap-0 divide-x divide-white/20">
          {actionPanels.map((panel, index) => {
            const Icon = iconMap[panel.icon]
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-8 text-center"
              >
                <Icon size={40} className="text-accent mb-4" aria-hidden="true" />
                <h3 className="text-white text-xl font-bold mb-3">{panel.title}</h3>
                <p className="text-white/90 mb-6 text-sm">{panel.description}</p>
                <Link
                  to={panel.link}
                  className="text-accent font-bold hover:text-accent-light transition-colors"
                >
                  {panel.linkText}
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
