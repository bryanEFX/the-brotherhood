import { nav } from '../content/copy'
import { Mark } from './Mark'

export function Footer() {
  return (
    <footer className="bg-navy py-14 text-ivory">
      <div className="shell flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="flex items-center gap-3 font-display font-bold tracking-[0.16em]"><Mark className="h-6 w-9" />THE BROTHERHOOD</p>
          <p className="mt-3 text-ivory/70">Empowering men’s mental health and emotional intelligence.</p>
          <p className="mt-6 max-w-md text-sm text-ivory/60">
            The Brotherhood is a peer community, not therapy or a counselling service. If you or someone near you is in immediate danger, contact local emergency services or go to the nearest health facility.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {nav.map((item) => (
            <li key={item.href}><a href={item.href} className="text-ivory/80 hover:text-gold">{item.label}</a></li>
          ))}
          <li><a href="#pitch" className="text-ivory/80 hover:text-gold">Pitch Deck</a></li>
        </ul>
      </div>
      <p className="shell mt-10 text-sm text-ivory/50">© {new Date().getFullYear()} The Brotherhood · Botswana</p>
    </footer>
  )
}
