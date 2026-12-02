import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { microChurchZones } from '../data/homepageImages'
import Button from './Button'

export default function MicroChurchZones() {
  return (
    <div className="bg-surface rounded-xl p-8">
      <div className="flex items-center gap-3 mb-6">
        <MapPin size={32} className="text-accent" aria-hidden="true" />
        <h2 className="text-primary-dark text-2xl font-bold">Micro Church Zones</h2>
      </div>
      <p className="text-primary mb-6">
        Fellowship, prayer and discipleship in your area.
      </p>
      <div className="space-y-3 mb-6">
        {microChurchZones.map((zone) => (
          <div
            key={zone.letter}
            className="flex items-center gap-3 bg-surface-dark rounded-lg p-3"
          >
            <span className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-primary-dark font-bold text-sm">
              {zone.letter}
            </span>
            <span className="text-primary-dark font-medium">
              {zone.places}
              {zone.requiresConfirmation && (
                <span className="text-red-600 text-xs ml-2">(Requires confirmation)</span>
              )}
            </span>
          </div>
        ))}
      </div>
      <Button variant="primary" className="w-full w-fit">
        Explore Micro Churches
      </Button>
    </div>
  )
}
