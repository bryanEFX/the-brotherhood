import { BookOpen, MessageCircle, ShieldCheck, Users } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { offerings } from '../content/copy'

const icons = { users: Users, book: BookOpen, shield: ShieldCheck, chat: MessageCircle }

export function Solution() {
  return (
    <section id="what-we-do" aria-labelledby="solution-title" className="section bg-paper">
      <div className="shell">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <p className="text-lg text-gold-ink">Our solution</p>
            <h2 id="solution-title" className="title mt-3">The Brotherhood Steps In.</h2>
          </div>
          <p className="max-w-lg text-xl leading-relaxed text-slate">For young men, we make honesty normal, so nobody carries the weight alone.</p>
        </Reveal>

        <ul className="mt-16 grid gap-px border border-navy/15 bg-navy/15 md:grid-cols-6">
          {offerings.map((item, i) => {
            const Icon = icons[item.icon]
            const span = ['md:col-span-4 bg-navy text-ivory', 'md:col-span-2 bg-ivory', 'md:col-span-2 bg-ivory', 'md:col-span-4 bg-paper'][i]
            return (
              <li key={item.title} className={`group flex min-h-60 flex-col justify-between gap-10 p-7 sm:p-10 ${span}`}>
                <div className="flex items-start justify-between gap-4">
                  <Icon className={`size-8 transition-transform duration-300 group-hover:-translate-y-1 ${i === 0 ? 'text-gold' : 'text-gold-ink'}`} strokeWidth={1.5} aria-hidden />
                  {'status' in item && <span className="border border-gold-ink/50 px-3 py-1 text-sm font-bold text-gold-ink">{item.status}</span>}
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl">{item.title}</h3>
                  <p className={`mt-3 max-w-sm text-lg ${i === 0 ? 'text-ivory/80' : 'text-slate'}`}>{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <Reveal className="mt-20 text-center">
          <p className="mx-auto max-w-3xl font-display text-3xl leading-snug sm:text-4xl">
            We’re not therapy. We’re not a lecture. <span className="text-gold-ink">We’re brothers being honest.</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
