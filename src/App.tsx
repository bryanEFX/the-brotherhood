import { MotionConfig } from 'framer-motion'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { Audience } from './sections/Audience'
import { Business } from './sections/Business'
import { Closing } from './sections/Closing'
import { Hero } from './sections/Hero'
import { Impact } from './sections/Impact'
import { PitchDeck } from './sections/PitchDeck'
import { Problem } from './sections/Problem'
import { Roadmap } from './sections/Roadmap'
import { Solution } from './sections/Solution'
import { Team } from './sections/Team'
import { Thabo } from './sections/Thabo'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:bg-gold focus:px-4 focus:py-2">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Problem />
        <Thabo />
        <Solution />
        <Audience />
        <Impact />
        <Business />
        <Roadmap />
        <Team />
        <PitchDeck />
        <Closing />
      </main>
      <Footer />
    </MotionConfig>
  )
}
