import { AtSign, Mail, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { Picture } from '../components/Picture'
import { Reveal } from '../components/Reveal'
import { photos } from '../config/images'
import { site } from '../config/site'

const { email, whatsapp, instagram } = site.contact

const channels = [
  email && { label: email, href: `mailto:${email}`, icon: Mail },
  whatsapp && { label: 'WhatsApp us', href: `https://wa.me/${whatsapp}`, icon: MessageCircle },
  instagram && { label: 'Instagram', href: instagram, icon: AtSign },
].filter((c) => !!c)

export function Closing() {
  const [open, setOpen] = useState(false)

  return (
    <section id="contact" aria-labelledby="closing-title" className="bg-navy text-ivory">
      <div className="section shell">
        <Reveal>
          <p className="max-w-3xl font-display text-2xl leading-snug text-ivory/80 sm:text-3xl">
            We’re not another event. We’re not another talk. We’re a brotherhood where no man carries it alone.
          </p>
        </Reveal>
        <Reveal className="mt-16 lg:mt-24">
          <p className="max-w-5xl font-display text-3xl leading-tight sm:text-5xl lg:text-6xl">
            The next Thabo shouldn’t have to wait until he’s breaking to learn he never had to carry the weight alone.
          </p>
        </Reveal>
      </div>

      <div className="lg:grid lg:grid-cols-2">
        <figure className="relative min-h-80">
          <div className="absolute inset-0">
            <Picture photo={photos.closing} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full" />
          </div>
          <figcaption className="absolute bottom-0 left-0 bg-navy/85 px-3 py-1.5 text-xs text-ivory/80">
            Stock photo: <a className="underline" href={photos.closing.page} target="_blank" rel="noreferrer">{photos.closing.credit}</a>
          </figcaption>
        </figure>
        <div className="bg-gold px-5 py-20 text-navy sm:px-12 lg:py-28">
          <Reveal>
            <h2 id="closing-title" className="text-5xl leading-none tracking-tight sm:text-7xl">You’re not alone, bro.</h2>
            <p className="mt-6 max-w-md text-xl leading-relaxed">Let’s build a generation where no young man has to figure it all out alone.</p>
            <button type="button" className="btn-navy mt-8" aria-expanded={open} aria-controls="contact-panel" onClick={() => setOpen(!open)}>Get in Touch</button>
            <div id="contact-panel" hidden={!open} className="mt-6 max-w-md">
              {channels.length ? (
                <ul className="space-y-3">
                  {channels.map(({ label, href, icon: Icon }) => (
                    <li key={href}><a href={href} className="inline-flex items-center gap-3 text-lg font-bold underline underline-offset-4"><Icon className="size-5" aria-hidden />{label}</a></li>
                  ))}
                </ul>
              ) : (
                <p className="border border-dashed border-navy/60 p-4">
                  <strong>Placeholder:</strong> contact details have not been added yet. They will appear here once The Brotherhood publishes them.
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
