import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, Focus, Workflow, Layers3 } from 'lucide-react'
import { journey, exploring } from './data/profile'
import { Reveal } from './Motion'

gsap.registerPlugin(ScrollTrigger)
const wrap = (step: number) => ((step % 3) + 3) % 3

export function Timeline() {
  const [step, setStep] = useState(1)
  const rotor = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; id: number } | null>(null)
  const [dragRevision, setDragRevision] = useState(0)
  const index = wrap(step)
  const item = journey[index]
  useLayoutEffect(() => {
    if (!rotor.current) return
    const tween = gsap.to(rotor.current, { '--turn': step * -120 + 'deg', duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : .63, ease: 'power3.out', overwrite: true })
    return () => { tween.kill() }
  }, [step, dragRevision])
  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || (event.target as HTMLElement).closest('button')) return
    drag.current = { x: event.clientX, id: event.pointerId }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId || !rotor.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.killTweensOf(rotor.current)
    const sweep = gsap.utils.clamp(-120, 120, (event.clientX - drag.current.x) * .85)
    gsap.set(rotor.current, { '--turn': step * -120 + sweep + 'deg' })
  }
  function end(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return
    const distance = event.clientX - drag.current.x
    drag.current = null
    if (Math.abs(distance) > 24) setStep(value => value + (distance < 0 ? 1 : -1))
    else setDragRevision(value => value + 1)
  }
  return <div className="radial-timeline" onKeyDown={event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    setStep(value => value + (event.key === 'ArrowRight' ? 1 : -1))
  }}>
    <div className="radial-controls">
      <div className="dial" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={() => { drag.current = null; setDragRevision(value => value + 1) }}>
        <div className="dial-center mono" aria-hidden="true">2025<br />—<br />2029</div>
        <div className="dial-rotor" ref={rotor}>
          {journey.map((entry, i) => <div className="dial-point" key={entry.year} style={{ '--position': i * 120 + 'deg' } as React.CSSProperties}>
            <button type="button" aria-pressed={i === index} onClick={() => setStep(value => value + (i === index ? 0 : wrap(i - index) === 1 ? 1 : -1))}>{entry.year}</button>
          </div>)}
        </div>
      </div>
      <div className="dial-nav"><button type="button" aria-label="Previous year" onClick={() => setStep(step - 1)}><ArrowLeft /></button><span>Drag or select a year</span><button type="button" aria-label="Next year" onClick={() => setStep(step + 1)}><ArrowRight /></button></div>
    </div>
    <div className="radial-story" aria-live="polite" aria-atomic="true"><Reveal key={item.year} immediate stagger={.045}><span className="radial-year mono">{item.year}</span><h3>{item.title}</h3><p>{item.text}</p></Reveal></div>
  </div>
}

const diagrams = [
  { icon: Focus, steps: ['Camera', 'Gesture', 'Action'] },
  { icon: Workflow, steps: ['Input', 'Model', 'Useful output'] },
  { icon: Layers3, steps: ['Problem', 'Prototype', 'Feedback'] },
]
export function Workbench() {
  const [active, setActive] = useState(0)
  const item = exploring[active]
  const { icon: Icon, steps } = diagrams[active]
  return <div className="workbench">
    <div className="workbench-options" role="group" aria-label="Exploration topics">{exploring.map((topic, i) => <button key={topic.title} type="button" aria-pressed={active === i} aria-controls="exploration-detail" onClick={() => setActive(i)}><span className="mono">0{i + 1}</span>{topic.title}<ArrowRight size={17} /></button>)}</div>
    <div className="workbench-display" id="exploration-detail" aria-live="polite"><Reveal key={item.title} immediate><Icon className="workbench-icon" size={62} strokeWidth={1} aria-hidden="true" /><h3>{item.title}</h3><p>{item.description}</p><ol className="workbench-flow">{steps.map(value => <li key={value}>{value}</li>)}</ol></Reveal></div>
  </div>
}

export function useScrollScenes() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 800px) and (prefers-reduced-motion: no-preference)', () => {
      const scenes = [
        ['#home', '.hero-intro', { yPercent: 5 }, 'top top', 'bottom top'],
        ['#home', '.hero-portrait img', { yPercent: 8, scale: 1.035 }, 'top top', 'bottom top'],
        ['#work', '.project-wall', { y: 36, scale: .985 }, 'top 94%', 'top 52%'],
        ['#about', '.about-id', { y: -18 }, 'top 99%', 'top 52%'],
        ['#about', '.about-prose', { x: 20, y: 15 }, 'top 94%', 'top 58%'],
        ['#journey', '.radial-controls', { x: -32 }, 'top 95%', 'top 48%'],
        ['#achievements', '.certificate-figure', { y: 46, rotate: -2 }, 'top 94%', 'top 37%'],
        ['#achievements', '.rank-figure', { y: 25, scale: .96 }, 'top 92%', 'top 50%'],
        ['#exploring', '.workbench-display', { x: 35 }, 'top 95%', 'top 48%'],
        ['#contact', '.contact-finale', { scale: .96, y: 26 }, 'top 96%', 'top 45%'],
      ] as const
      for (const [trigger, target, transform, start, end] of scenes) {
        const options = { ease: 'none', scrollTrigger: { trigger, start, end, scrub: .45 } }
        if (trigger === '#home') gsap.to(target, { ...transform, ...options })
        else gsap.from(target, { ...transform, ...options })
      }
    })
    return () => media.revert()
  }, [])
}
