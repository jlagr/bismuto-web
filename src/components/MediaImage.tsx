import Image, { type ImageProps } from 'next/image'

import { mediaPath } from '@/lib/mediaPath'
import type { Media } from '@/payload-types'

type Props = Omit<ImageProps, 'src' | 'alt' | 'width' | 'height'> & {
  media?: number | Media | null
  alt?: string
}

/** Imagen de la colección Medios con optimización de next/image (AVIF/WebP). */
export function MediaImage({ media, alt, fill, sizes, ...rest }: Props) {
  if (!media || typeof media !== 'object' || !media.url) return null
  const text = alt ?? media.alt ?? ''
  const common = { src: mediaPath(media.url), sizes: sizes ?? '100vw', ...rest }
  if (fill) return <Image {...common} alt={text} fill />
  return <Image {...common} alt={text} width={media.width ?? 1200} height={media.height ?? 800} />
}
