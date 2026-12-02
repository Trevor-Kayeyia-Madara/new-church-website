import { GraduationCap } from 'lucide-react'
import { homepageImages } from '../data/homepageImages'
import Button from './Button'

export default function EducationFeature() {
  return (
    <div className="bg-surface rounded-xl overflow-hidden flex flex-col h-[45vh] md:h-[50vh] lg:h-[55vh]">
      <img
        src={homepageImages.dominionSchool.url}
        alt={homepageImages.dominionSchool.alt}
        className="w-full h-1/2 object-cover"
      />
      <div className="p-4 sm:p-6 md:p-8 flex flex-col justify-center flex-1">
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap size={32} className="text-accent" aria-hidden="true" />
          <h2 className="text-primary-dark text-lg md:text-2xl font-bold">Dominion Educational Center</h2>
        </div>
        <p className="text-primary mb-6 text-sm md:text-base">
          A Christ-centered school providing quality education and character formation for our children.
        </p>
        <Button variant="primary" className="w-full md:w-fit">
          Explore the School
        </Button>
      </div>
    </div>
  )
}
