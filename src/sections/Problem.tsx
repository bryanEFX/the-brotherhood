import { motion } from 'framer-motion'
import { Reveal } from '../components/Reveal'
import { rules } from '../content/copy'

export function Problem() {
  return (
    <section id="story" aria-labelledby="problem-title" className="section">
      <div className="shell">
        <Reveal>
          <p className="text-lg text-gold-ink">The problem</p>
          <h2 id="problem-title" className="title mt-3 max-w-3xl">Three Rules Boys Never Question.</h2>
        </Reveal>

        <ol className="mt-14 border-t border-navy/15 lg:mt-20">
          {rules.map((rule) => (
            <li key={rule.quote} className="grid gap-4 border-b border-navy/15 py-10 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-12 lg:py-14">
              {/* The gold line crosses each rule out as it is read: a script being unlearned */}
              <p className="font-display text-[clamp(2.25rem,6.4vw,5.25rem)] leading-[1.08] tracking-tight">
                “
                <motion.span
                  className="bg-[linear-gradient(var(--color-gold),var(--color-gold))] box-decoration-clone bg-left bg-no-repeat"
                  style={{ backgroundPositionY: '58%' }}
                  initial={{ backgroundSize: '0% 0.07em' }}
                  whileInView={{ backgroundSize: '100% 0.07em' }}
                  viewport={{ once: true, margin: '0px 0px -30% 0px' }}
                  transition={{ duration: 0.9, delay: 0.25, ease: 'easeInOut' }}
                >
                  {rule.quote}
                </motion.span>
                ”
              </p>
              <p className="max-w-sm text-lg leading-relaxed text-slate lg:pb-2 lg:text-xl">{rule.effect}</p>
            </li>
          ))}
        </ol>

        <Reveal className="mt-14 lg:mt-20 lg:ml-[20%]">
          <p className="max-w-3xl font-display text-2xl leading-snug sm:text-3xl lg:text-4xl">
            It isn’t weakness. It isn’t a flaw. <span className="text-gold-ink">It’s a script, and scripts can be unlearned.</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
