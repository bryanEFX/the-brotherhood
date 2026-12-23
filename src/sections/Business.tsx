import { Building2, Presentation } from 'lucide-react'
import { Reveal } from '../components/Reveal'

const streams = [
  { title: 'CSR partnerships', icon: Building2 },
  { title: 'Paid workshops for organisations', icon: Presentation },
]

export function Business() {
  return (
    <section aria-labelledby="business-title" className="section bg-paper">
      <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="text-lg text-gold-ink">Our business model</p>
          <h2 id="business-title" className="title mt-3">Built to Last.</h2>
          <p className="mt-8 max-w-lg font-display text-2xl leading-snug sm:text-3xl">
            We’re not a charity. We’re not a one-off grant. We’re a programme built to last.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="self-end">
          <p className="text-lg text-slate">We aim to sustain the programme through two revenue streams.</p>
          <ul className="mt-6 border-t border-navy/20">
            {streams.map(({ title, icon: Icon }) => (
              <li key={title} className="flex items-center gap-6 border-b border-navy/20 py-8">
                <Icon className="size-8 shrink-0 text-gold-ink" strokeWidth={1.5} aria-hidden />
                <h3 className="text-2xl sm:text-3xl">{title}</h3>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
