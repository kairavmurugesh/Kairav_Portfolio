import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { journey } from './data/profile'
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

export function useScrollScenes() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 800px) and (prefers-reduced-motion: no-preference)', () => {
      const scenes = [
        ['#journey', '.radial-controls', { y: 16 }, 'top 95%', 'top 48%'],
        ['#achievements', '.certificate-figure', { y: 22 }, 'top 94%', 'top 37%'],
        ['#achievements', '.rank-figure', { y: 25, scale: .96 }, 'top 92%', 'top 50%'],
      ] as const
      for (const [trigger, target, transform, start, end] of scenes) {
        gsap.from(target, { ...transform, ease: 'none', scrollTrigger: { trigger, start, end, scrub: .45 } })
      }
    })

    media.add({ desktop: '(min-width: 800px)', mobile: '(max-width: 799px)', motion: '(prefers-reduced-motion: no-preference)' }, context => {
      if (!context.conditions?.motion) return
      const desktop = context.conditions.desktop
      const handoff = document.querySelector<HTMLElement>('.hero-handoff')
      const frame = handoff?.querySelector<HTMLElement>('.hero-handoff-frame')
      const phrase = frame?.querySelector('h2')
      if (!handoff || !frame || !phrase) return

      // Hero separates into text and image planes as the philosophy scene approaches.
      const hero = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '#home', start: 0, endTrigger: handoff, end: 'top 27%', scrub: .18 },
      })
      hero.to('.hero-signature', { y: desktop ? 30 : 8, scale: desktop ? .91 : .97, transformOrigin: 'left center' }, 0)
        .to('.hero-support', { y: desktop ? 20 : 8, opacity: .78 }, 0)
        .to('.hero-portrait img', { yPercent: desktop ? 6 : 2, scale: desktop ? 1.17 : 1.05 }, 0)
        .fromTo('.identity-hero .hero-portrait', { clipPath: 'inset(0% 0% 0% 0%)' },
          { clipPath: desktop ? 'inset(4% 5% 7% 0%)' : 'inset(2% 2% 3% 2%)' }, 0)

      // The fixed stage has a finite travel budget. The text itself remains a single text run.
      handoff.dataset.scrollScene = ''
      const edge = (direction: 'left' | 'right') => {
        const viewport = frame.getBoundingClientRect()
        const text = phrase.getBoundingClientRect()
        const currentX = Number(gsap.getProperty(phrase, 'x'))
        return direction === 'left'
          ? viewport.left - (text.right - currentX) - 4
          : viewport.right - (text.left - currentX) + 4
      }
      const stageStart = () => 'top top+=' + getComputedStyle(frame).top
      const crossing = gsap.timeline({
        scrollTrigger: {
          trigger: handoff, start: stageStart,
          end: () => '+=' + (handoff.offsetHeight - frame.offsetHeight),
          scrub: true, invalidateOnRefresh: true,
        },
      })
      crossing.fromTo(phrase, { x: () => edge('left') }, { x: () => -frame.clientWidth * .02, ease: 'power1.out', duration: .4 })
        .to(phrase, { x: () => frame.clientWidth * .02, ease: 'none', duration: .2 })
        .to(phrase, { x: () => edge('right'), ease: 'power1.in', duration: .4 })

      // Keep each passage in flow. Animate its approach and release without hiding body copy.
      const passages = document.querySelectorAll('.about-chapters article')
      const identity = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '#about', start: 'top 92%', end: 'top 39%', scrub: .2 },
      })
      identity.from('.about-main', { x: desktop ? -18 : 0, y: 18, opacity: .82 }, 0)
        .from('.about-id', { y: desktop ? 38 : 0, opacity: .8 }, .08)

      passages.forEach((passage, index) => {
        const heading = passage.querySelector('h3')
        const copy = passage.querySelector('.about-chapter-copy')
        if (!heading || !copy) return
        const scene = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: passage, start: 'top 94%', end: 'bottom 24%', scrub: .18 },
        })
        scene.fromTo(heading, { x: desktop ? (index % 2 === 0 ? -16 : 12) : 0, y: 12, opacity: .82 },
          { x: 0, y: 0, opacity: 1, duration: .36 }, 0)
          .fromTo(copy, { y: 18, opacity: .87 }, { y: 0, opacity: 1, duration: .34 }, .07)
          .to(heading, { y: -8, opacity: .85, duration: .23 }, .77)
      })

      const work = gsap.timeline({
        scrollTrigger: {
          trigger: '#work', start: 'top 94%', endTrigger: '.project-row:first-child .project-row-media',
          end: 'top 43%', scrub: .2,
        },
      })
      work.fromTo('.project-row:first-child .project-visual', { clipPath: 'inset(11% 17% 11% 6%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: .86, ease: 'power2.inOut' }, 0)
        .from('.work-header', { y: 22, opacity: .78, duration: .58, ease: 'power2.out' }, .15)

      const refresh = () => ScrollTrigger.refresh()
      document.fonts.addEventListener('loadingdone', refresh)
      return () => {
        document.fonts.removeEventListener('loadingdone', refresh)
        delete handoff.dataset.scrollScene
      }
    })

    media.add('(prefers-reduced-motion: no-preference)', () => {
      for (const selector of ['.about-band', '#work', '#journey']) {
        const scene = document.querySelector(selector)
        if (!scene) continue
        gsap.from(scene, {
          '--handoff': 0,
          ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top 96%', end: 'top 64%', scrub: true },
        })
      }
    })
    return () => media.revert()
  }, [])
}
