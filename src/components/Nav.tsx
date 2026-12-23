import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../content/copy'
import { Mark } from './Mark'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWide = () => wide.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-ivory transition-colors duration-300 ${scrolled || open ? 'border-b border-ivory/10 bg-navy' : 'bg-transparent'}`}>
      <nav aria-label="Main" className="shell flex h-18 items-center justify-between gap-6">
        <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-2 font-display text-xs font-bold tracking-[0.14em] whitespace-nowrap min-[360px]:gap-3 min-[360px]:text-sm min-[360px]:tracking-[0.16em]">
          <Mark className="h-6 w-9" />
          THE BROTHERHOOD
        </a>
        <ul className="hidden items-center gap-7 text-sm lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="py-2 text-ivory/85 transition-colors hover:text-gold">{item.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn-gold hidden min-h-10 px-5 py-2 text-sm lg:inline-flex">Join the Brotherhood</a>
        <button type="button" className="-mr-2 grid size-11 place-items-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="shell flex h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto bg-navy pt-6 pb-10 lg:hidden">
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="border-b border-ivory/10">
                <a href={item.href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl">{item.label}</a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={() => setOpen(false)} className="btn-gold mt-8">Join the Brotherhood</a>
        </div>
      )}
    </header>
  )
}
