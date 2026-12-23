import { motion, useScroll } from 'framer-motion'
import { useRef } from 'react'
import { Reveal } from '../components/Reveal'
import { thabo } from '../content/copy'

export function Thabo() {
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 60%'] })

  return (
    <section aria-labelledby="thabo-title" className="section bg-navy text-ivory">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="thabo-title" className="title">Meet Thabo</h2>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-ivory/75">
              Thabo is not one real person. He is a representative character, standing in for every young man who learned to stay quiet.
            </p>
          </div>

          <ol ref={list} className="relative pl-8 sm:pl-12">
            <span aria-hidden className="absolute top-2 bottom-2 left-0 w-px bg-ivory/15" />
            <motion.span aria-hidden className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gold" style={{ scaleY: scrollYProgress }} />
            {thabo.map((step, i) => (
              <li key={step.title} className="relative pb-16 last:pb-0 lg:pb-24">
                <span aria-hidden className="absolute top-2 -left-8 size-3 -translate-x-1/2 rounded-full border-2 border-gold bg-navy sm:-left-12" />
                <Reveal>
                  <p className="font-display text-gold">0{i + 1}</p>
                  <h3 className="mt-2 text-3xl sm:text-4xl">{step.title}</h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-ivory/80">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-24 border-t border-ivory/15 pt-16 lg:mt-32">
          <blockquote className="max-w-4xl font-display text-3xl leading-tight text-gold italic sm:text-4xl lg:text-5xl">
            “Silence wasn’t a choice anymore. It was just who he was.”
          </blockquote>
          <p className="mt-10 max-w-2xl text-xl leading-relaxed lg:ml-auto lg:text-2xl">
            He wasn’t weak. He wasn’t broken. He was never taught how to put it down.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
