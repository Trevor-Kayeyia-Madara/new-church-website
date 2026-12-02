import { useState } from 'react'
import { Camera } from 'lucide-react'

export default function MinistryPhoto({ ministry, groupType = 'ministry', className = '' }) {
  const [unavailable, setUnavailable] = useState(!ministry.url)

  if (unavailable) {
    return (
      <div className={`flex items-center justify-center bg-light-surface-container text-light-primary ${className}`} aria-hidden="true">
        <Camera size={24} />
      </div>
    )
  }

  return (
    <img
      src={ministry.url}
      alt={`${ministry.name} ${groupType}`}
      loading="lazy"
      onError={() => setUnavailable(true)}
      className={className}
    />
  )
}
