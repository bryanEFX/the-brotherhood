import { Reveal } from '../components/Reveal'

const stats = [
  { value: '23', label: 'Customer discovery interviews.' },
  { value: '17', label: 'Survey responses.' },
]

export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="section bg-navy text-ivory">
      <div className="shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="text-lg text-gold">Our impact so far</p>
          <h2 id="impact-title" className="title mt-3">We started by listening.</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-ivory/75">
            These figures count our early research. They are not programme participants or outcomes. Pilot group sessions come next.
          </p>
        </Reveal>
        <dl className="grid gap-px bg-ivory/15 sm:grid-cols-2">
          {stats.map((s, i) => (
            <Reveal key={s.value} delay={i * 0.12} className="bg-navy py-6 sm:px-8">
              <div className="flex flex-col">
                <dt className="order-2 mt-4 max-w-48 text-xl leading-snug">{s.label}</dt>
                <dd className="order-1 font-display text-[clamp(7rem,17vw,13rem)] leading-none text-gold tabular-nums">{s.value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
