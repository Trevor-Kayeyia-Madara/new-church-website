import { Users } from 'lucide-react'
import { homepageImages } from '../data/homepageImages'
import Button from './Button'

export default function ParokiaFeature() {
  return (
    <div className="bg-surface rounded-xl overflow-hidden flex flex-col md:flex-row h-[50vh] md:h-[55vh] lg:h-[60vh]">
      <div className="w-full md:w-1/2 h-1/3 md:h-full">
        <img
          src={homepageImages.parokiaMinistry.url}
          alt={homepageImages.parokiaMinistry.alt}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="w-full md:w-1/2 p-4 sm:p-6 md:p-8 flex flex-col justify-center">
        <Users size={40} className="text-accent mb-4" aria-hidden="true" />
        <h2 className="text-primary-dark text-xl md:text-2xl font-bold mb-3">Parokia Ministry</h2>
        <p className="text-primary mb-6 text-sm md:text-base">
          A warm welcome for all new visitors. Register, connect and become part of the DC Utawala family.
        </p>
        <Button variant="primary" className="w-fit">
          Register as a New Visitor
        </Button>
      </div>
    </div>
  )
}
