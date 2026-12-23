import { useState } from 'react'
import type { Photo } from '../config/images'

type Props = { photo: Photo; className?: string; sizes: string; priority?: boolean }

const isRemote = (src: string) => src.startsWith('https://images.pexels.com')

/** Responsive photo with a calm brand fallback if the image cannot load. */
export function Picture({ photo, className = '', sizes, priority }: Props) {
  const [failed, setFailed] = useState(false)
  const srcSet = isRemote(photo.src)
    ? [640, 960, 1400, 2000].map((w) => `${photo.src}&w=${w} ${w}w`).join(', ')
    : undefined

  return (
    <div className={`relative overflow-hidden bg-navy-soft ${className}`}>
      {failed ? (
        <div role="img" aria-label={photo.alt} className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-ivory/70">
          Photograph unavailable
        </div>
      ) : (
        <img
          src={isRemote(photo.src) ? `${photo.src}&w=1400` : photo.src}
          srcSet={srcSet}
          sizes={sizes}
          alt={photo.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  )
}
