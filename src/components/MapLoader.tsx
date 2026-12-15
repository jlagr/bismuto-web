'use client'

import { useState } from 'react'

import { Icon } from './Icon'

/** El mapa solo se carga al hacer clic: sin cookies de terceros hasta que el usuario lo pide. */
export function MapLoader({ src, label, pendingLabel }: { src?: string | null; label: string; pendingLabel: string }) {
  const [loaded, setLoaded] = useState(false)
  if (!src) {
    return (
      <div className="map">
        <span className="map-note">
          <Icon name="pin" />
          {pendingLabel}
        </span>
      </div>
    )
  }
  return (
    <div className="map">
      {loaded ? (
        <iframe src={src} title={label} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <button type="button" onClick={() => setLoaded(true)}>
          <Icon name="pin" />
          {label}
        </button>
      )}
    </div>
  )
}
