import { Clock, Calendar, Users } from 'lucide-react'
import { serviceSchedule } from '../data/homepageImages'

export default function ServiceSchedule() {
  return (
    <div className="bg-surface rounded-xl p-4 sm:p-5 md:p-6 h-[40vh] md:h-[50vh] lg:h-[55vh] flex flex-col">
      <h2 className="text-primary-dark text-lg md:text-2xl font-extrabold mb-4 md:mb-6 flex items-center gap-3">
        <Clock size={28} className="text-accent" aria-hidden="true" />
        Service & Fellowship Schedule
      </h2>

      <div className="space-y-3 flex-1 overflow-y-auto">
        {/* Sunday Services */}
        <div className="bg-surface-dark rounded-lg p-3 sm:p-4">
          <div className="flex items-start gap-3">
            <Calendar size={20} className="text-accent mt-1 flex-shrink-0" aria-hidden="true" />
            <div className="flex-1">
              <h3 className="text-primary-dark font-bold mb-2 text-sm md:text-base">Sunday Services</h3>
              <div className="space-y-1 text-xs md:text-sm">
                <p>
                  <span className="font-semibold">First Service:</span> {serviceSchedule.sundayServices.first}
                </p>
                <p>
                  <span className="font-semibold">Second Service:</span> {serviceSchedule.sundayServices.second}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ignite Service */}
        <div className="bg-surface-dark rounded-lg p-3 sm:p-4">
          <div className="flex items-start gap-3">
            <Clock size={20} className="text-accent mt-1 flex-shrink-0" aria-hidden="true" />
            <div className="flex-1">
              <h3 className="text-primary-dark font-bold mb-1 text-sm md:text-base">Ignite Service</h3>
              <p className="text-xs md:text-sm">
                <span className="font-semibold">{serviceSchedule.igniteService.day}:</span> {serviceSchedule.igniteService.time}
              </p>
            </div>
          </div>
        </div>

        {/* Micro Church Fellowships */}
        <div className="bg-surface-dark rounded-lg p-3 sm:p-4">
          <div className="flex items-start gap-3">
            <Users size={20} className="text-accent mt-1 flex-shrink-0" aria-hidden="true" />
            <div className="flex-1">
              <h3 className="text-primary-dark font-bold mb-2 text-sm md:text-base">Micro Church Fellowships</h3>
              <div className="space-y-1 text-xs md:text-sm">
                <p>
                  <span className="font-semibold">Tuesdays:</span> {serviceSchedule.microChurchFellowships.tuesday}
                </p>
                <p>
                  <span className="font-semibold">Saturdays:</span> {serviceSchedule.microChurchFellowships.saturday}
                </p>
                <p>
                  <span className="font-semibold">Sundays:</span> {serviceSchedule.microChurchFellowships.sunday}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
