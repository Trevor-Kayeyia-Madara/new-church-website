import { homepageImages } from '../data/homepageImages'

export default function SeniorPastorsFeature() {
  return (
    <div className="bg-surface rounded-xl overflow-hidden relative self-start h-[40vh] md:h-[50vh] lg:h-[55vh]">
      <img
        src={homepageImages.seniorPastors.url}
        alt={homepageImages.seniorPastors.alt}
        className="w-full h-full object-cover object-[50%_15%]"
      />
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-primary/90 to-transparent">
        <p className="text-accent font-semibold text-xs tracking-wider uppercase mb-2">
          OUR SENIOR PASTORS
        </p>
        <h3 className="text-white text-lg md:text-xl font-bold">Rev. Emmanuel & Lucy Kokonyo</h3>
      </div>
    </div>
  )
}
