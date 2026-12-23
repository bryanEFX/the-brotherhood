import { Picture } from '../components/Picture'
import { Reveal } from '../components/Reveal'
import { photos } from '../config/images'
import { audience } from '../content/copy'

export function Audience() {
  return (
    <section aria-labelledby="audience-title" className="section">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <figure>
          <Picture photo={photos.community} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" />
          <figcaption className="mt-3 text-sm text-slate">
            Stock photo: <a className="underline" href={photos.community.page} target="_blank" rel="noreferrer">{photos.community.credit}</a>
          </figcaption>
        </figure>
        <Reveal className="self-center">
          <p className="text-lg text-gold-ink">Who we serve</p>
          <h2 id="audience-title" className="title mt-3">Boys and Young Men.</h2>
          <dl className="mt-10 border-t border-navy/15">
            {audience.map((row) => (
              <div key={row.term} className="grid gap-1 border-b border-navy/15 py-6 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-display text-lg">{row.term}</dt>
                <dd className="text-lg text-slate">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
