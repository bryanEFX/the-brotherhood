import { motion } from 'framer-motion'
import { ArrowDown, Presentation } from 'lucide-react'
import { Picture } from '../components/Picture'
import { photos } from '../config/images'

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="bg-navy text-ivory lg:grid lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className="flex flex-col justify-center px-5 pt-32 pb-14 sm:px-8 lg:py-32 lg:pr-14 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]">
        <motion.h1 id="hero-title" {...enter(0)} className="text-[clamp(3.25rem,9vw,7rem)] leading-[0.98] tracking-tight">
          You’re not<br />alone, <span className="text-gold">bro.</span>
        </motion.h1>
        <motion.p {...enter(0.1)} className="mt-8 max-w-xl font-display text-xl leading-snug sm:text-2xl">
          Empowering men to speak, connect and grow beyond the expectations that taught them to stay silent.
        </motion.p>
        <motion.p {...enter(0.18)} className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">
          The Brotherhood is creating a generation of young men who understand that vulnerability isn’t weakness, asking for help isn’t failure, and no one should have to carry life’s weight alone.
        </motion.p>
        <motion.div {...enter(0.26)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#story" className="btn-gold">Discover Our Mission <ArrowDown className="size-4" aria-hidden /></a>
          <a href="#pitch" className="btn-ghost"><Presentation className="size-4" aria-hidden /> Explore Our Pitch</a>
        </motion.div>
      </div>
      <figure className="relative">
        <Picture photo={photos.hero} priority sizes="(min-width: 1024px) 45vw, 100vw" className="h-[62svh] max-h-[36rem] lg:absolute lg:inset-0 lg:h-full lg:max-h-none" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-navy/85 to-transparent lg:block" />
        <figcaption className="absolute right-0 bottom-0 bg-navy/85 px-3 py-1.5 text-xs text-ivory/80">
          Stock photo: <a className="underline" href={photos.hero.page} target="_blank" rel="noreferrer">{photos.hero.credit}</a>
        </figcaption>
      </figure>
    </section>
  )
}
