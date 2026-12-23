import { Reveal } from '../components/Reveal'
import { roadmap } from '../content/copy'

export function Roadmap() {
  return (
    <section aria-labelledby="roadmap-title" className="section">
      <div className="shell">
        <Reveal>
          <p className="text-lg text-gold-ink">Roadmap</p>
          <h2 id="roadmap-title" className="title mt-3">From Pilot to Programme.</h2>
        </Reveal>
        <ol className="mt-16 grid lg:grid-cols-3">
          {roadmap.map((stage, i) => (
            <li key={stage.phase} className={`relative border-l pb-12 pl-8 last:pb-0 lg:border-t lg:border-l-0 lg:pt-10 lg:pr-10 lg:pb-0 lg:pl-0 ${i === 0 ? 'border-gold' : 'border-navy/20'}`}>
              <span aria-hidden className={`absolute top-1 -left-2 size-4 rounded-full border-2 lg:-top-2 lg:left-0 ${i === 0 ? 'border-gold bg-gold' : 'border-navy/40 bg-ivory'}`} />
              <Reveal delay={i * 0.12}>
                <p className="font-bold text-gold-ink">{stage.phase}</p>
                <h3 className="mt-2 text-2xl sm:text-3xl">{stage.when}</h3>
                <p className="mt-4 max-w-xs text-lg leading-relaxed text-slate">{stage.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
