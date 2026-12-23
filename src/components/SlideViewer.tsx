import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { slideTitles } from '../content/copy'

/** Image-based deck viewer: renders reliably on phones, where embedded PDFs often don't. */
export function SlideViewer({ index, onChange }: { index: number; onChange: (i: number) => void }) {
  const total = slideTitles.length
  const startX = useRef<number | null>(null)
  const [failed, setFailed] = useState(false)
  const go = (i: number) => {
    setFailed(false)
    onChange(Math.min(total - 1, Math.max(0, i)))
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(index + 1)
    if (e.key === 'ArrowLeft') go(index - 1)
  }
  const onTouchEnd = (e: TouchEvent) => {
    if (startX.current === null) return
    const dx = e.changedTouches[0].clientX - startX.current
    if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1))
    startX.current = null
  }

  const arrow = 'grid size-12 cursor-pointer place-items-center border border-current/30 transition-colors hover:border-gold hover:text-gold disabled:cursor-default disabled:opacity-30'

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Pitch deck slides" onKeyDown={onKey}>
      <div
        tabIndex={0}
        className="aspect-video w-full touch-pan-y bg-navy-soft select-none"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        {failed ? (
          <p className="grid h-full place-items-center p-6 text-center text-ivory">This slide preview is unavailable.</p>
        ) : (
          <img
            src={`/slides/slide-${index + 1}.webp`}
            alt={`Slide ${index + 1} of ${total}: ${slideTitles[index]}`}
            width={1600}
            height={900}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-contain"
          />
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <button type="button" className={arrow} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide"><ChevronLeft aria-hidden /></button>
        <p aria-live="polite" className="text-center">
          <span className="tabular-nums">{index + 1} / {total}</span>
          <span className="block text-sm opacity-75">{slideTitles[index]}</span>
        </p>
        <button type="button" className={arrow} onClick={() => go(index + 1)} disabled={index === total - 1} aria-label="Next slide"><ChevronRight aria-hidden /></button>
      </div>
    </div>
  )
}
