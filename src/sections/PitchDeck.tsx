import { useRef, useState } from 'react'
import { Download, ExternalLink, Maximize2, X } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SlideViewer } from '../components/SlideViewer'
import { site } from '../config/site'

export function PitchDeck() {
  const [slide, setSlide] = useState(0)
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  const view = () => {
    setOpen(true)
    dialog.current?.showModal()
    document.body.style.overflow = 'hidden'
  }
  const onClose = () => {
    setOpen(false)
    document.body.style.overflow = ''
  }

  return (
    <section id="pitch" aria-labelledby="pitch-title" className="section bg-navy-soft text-ivory">
      <div className="shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-16">
        <Reveal>
          <h2 id="pitch-title" className="title">Our five-minute pitch.</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-ivory/80">The full presentation, for partners, mentors and anyone who wants the whole story.</p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <button type="button" className="btn-gold w-full sm:w-64" onClick={view}><Maximize2 className="size-4" aria-hidden /> View Pitch Deck</button>
            <a className="btn-ghost w-full sm:w-64" href={site.deck.pdf} target="_blank" rel="noreferrer"><ExternalLink className="size-4" aria-hidden /> Open PDF</a>
            <a className="btn-ghost w-full sm:w-64" href={site.deck.pdf} download={site.deck.fileName}><Download className="size-4" aria-hidden /> Download PDF</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <SlideViewer index={slide} onChange={setSlide} />
        </Reveal>
      </div>

      <dialog ref={dialog} onClose={onClose} aria-label="Pitch deck viewer" className="m-0 h-dvh max-h-none w-screen max-w-none bg-navy text-ivory backdrop:bg-navy">
        {open && (
          <div className="mx-auto flex min-h-full w-full max-w-[min(100%,calc((100dvh-11rem)*16/9+2rem))] min-w-[min(100%,36rem)] flex-col justify-center p-4">
            <div className="mb-3 flex justify-end">
              <button type="button" autoFocus onClick={() => dialog.current?.close()} className="btn-ghost min-h-11 px-4 py-2"><X className="size-4" aria-hidden /> Close</button>
            </div>
            <SlideViewer index={slide} onChange={setSlide} />
          </div>
        )}
      </dialog>
    </section>
  )
}
