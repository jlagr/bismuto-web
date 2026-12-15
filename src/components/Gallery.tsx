'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

export type GalleryImage = { url: string; alt: string }

export function Gallery({ images }: { images: GalleryImage[] }) {
  const t = useTranslations('developments')
  const [index, setIndex] = useState(0)
  if (images.length === 0) return null
  const current = images[index]
  return (
    <div className="gallery" role="group" aria-label={t('gallery')}>
      <div className="main">
        <Image src={current.url} alt={current.alt} fill sizes="(max-width: 900px) 100vw, 600px" className="cover" priority />
      </div>
      {images.length > 1 && (
        <div className="thumbs">
          {images.slice(0, 8).map((img, i) => (
            <button
              key={img.url}
              type="button"
              aria-current={i === index ? 'true' : undefined}
              aria-label={t('showImage', { n: i + 1 })}
              onClick={() => setIndex(i)}
            >
              <Image src={img.url} alt="" fill sizes="140px" className="cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
