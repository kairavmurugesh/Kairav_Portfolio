import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heading } from './Motion'
import './curiosity.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const observations = [
  ['A camera', 'become a controller.'],
  ['A pair of earphones', 'become an interface.'],
  ['Health data', 'become something easier to understand.'],
] as const

export function Curiosity() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const section = root.current
    if (!section) return
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      section.querySelectorAll('.finale-beat').forEach(line => {
        const timeline = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: line, start: 'top 95%', end: 'top 70%', scrub: .18 },
        })
        timeline.from(line, { '--rule-length': .14, duration: .7 }, 0)
        timeline.from(line.querySelector('.finale-observation'), { y: 11, opacity: .72, duration: .55 }, .12)
      })
      gsap.from('.finale-next', {
        '--closing-rule': .14, ease: 'none',
        scrollTrigger: { trigger: '.finale-next', start: 'top 94%', end: 'center 67%', scrub: true },
      })
    })
    return () => motion.revert()
  }, { scope: root })

  return <section id="exploring" ref={root} className="curiosity" aria-labelledby="curiosity-title">
    <div className="shell finale-opening">
      <p className="eyebrow mono" id="curiosity-title">What if...?</p>
      <Heading as="h2" text="WHAT IF THE THINGS WE ALREADY USE COULD DO MORE?" />
      <ul className="finale-beats">
        {observations.map(([subject, result]) => <li className="finale-beat" key={subject}>
          <span className="finale-observation">{subject} <span className="shared-words">can</span> {result}</span>
        </li>)}
      </ul>
    </div>
    <div className="finale-dark">
      <div className="shell finale-next"><Heading as="h3" text="THE NEXT QUESTION IS WHAT COMES NEXT." /></div>
    </div>
  </section>
}
