import { Heart } from 'lucide-react'
import { homepageImages } from '../data/homepageImages'
import Button from './Button'

export default function DorcasFeature() {
  return (
    <div className="bg-primary rounded-xl overflow-hidden flex flex-col md:flex-row h-[50vh] md:h-[55vh] lg:h-[60vh]">
      <div className="w-full md:w-1/2 h-1/3 md:h-full">
        <img
          src={homepageImages.dorcasMinistry.url}
          alt={homepageImages.dorcasMinistry.alt}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="w-full md:w-1/2 p-4 sm:p-6 md:p-8 flex flex-col justify-center">
        <Heart size={40} className="text-accent mb-4" aria-hidden="true" />
        <h2 className="text-white text-xl md:text-2xl font-bold mb-3">Dorcas Ministry</h2>
        <p className="text-white/90 mb-6 text-sm md:text-base">
          Caring for the less fortunate through charity, donations and community support.
        </p>
        <Button variant="primary" className="w-fit">
          Support Dorcas
        </Button>
      </div>
    </div>
  )
}
