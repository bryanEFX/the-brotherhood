import { UserRound } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { site } from '../config/site'

export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="section bg-paper">
      <div className="shell grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <Reveal>
          <p className="text-lg text-gold-ink">The team</p>
          <h2 id="team-title" className="title mt-3">Who’s behind it.</h2>
        </Reveal>
        <ul className="grid gap-10 sm:grid-cols-2 sm:gap-8">
          {site.team.map((person, i) => (
            <li key={person.name} className={i === 1 ? 'sm:mt-16' : ''}>
              <Reveal delay={i * 0.1}>
                {person.photo ? (
                  <img src={person.photo} alt={person.name} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                ) : (
                  <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 border border-dashed border-navy/30 bg-ivory text-slate">
                    <UserRound className="size-12" strokeWidth={1} aria-hidden />
                    <p>Photograph to be added</p>
                  </div>
                )}
                <h3 className="mt-5 text-2xl">{person.name}</h3>
                <p className="mt-1 text-lg text-gold-ink">{person.role}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
