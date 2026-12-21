import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMedia } from './Motion'
import media from './data/scrollMedia.json'

gsap.registerPlugin(ScrollTrigger)

const framesPerSheet = 12
const sheetsAcross = 4
const scenes = {
  tennis: {
    id: 'beyond',
    label: 'Beyond code / Tennis',
    heading: 'BEYOND THE BASELINE.',
    description: 'Competitive tennis has shaped how I approach pressure, preparation and progress. The court is where I learned to adapt, compete and keep improving.',
    caption: 'A serve and the point that follows.',
    poster: '/images/personal/tennis-scroll-poster.webp',
    alt: 'Kairav serving and moving into the next shot on a blue tennis court',
  },
  training: {
    id: 'fitness',
    label: 'Beyond code / Strength training',
    heading: 'SHOW UP. REPEAT.',
    description: "Progress rarely happens all at once. It's built through repeated effort, consistent training and the decision to keep showing up.",
    caption: 'Bench press footage from a regular training session.',
    poster: '/images/personal/training-scroll-poster.webp',
    alt: 'Kairav completing a bench press set during strength training',
  },
}

export function ScrollFootage({ scene }: { scene: keyof typeof media }) {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const progress = useRef<HTMLProgressElement>(null)
  const info = scenes[scene]
  const source = media[scene]

  useEffect(() => {
    const section = root.current
    const surface = canvas.current
    const visual = stage.current
    const context = surface?.getContext('2d', { alpha: false })
    if (reduced || !section || !surface || !visual || !context) return

    let disposed = false
    let requested = 0
    let previous = -1
    const sheets = new Map<number, HTMLImageElement>()
    const failed = new Set<number>()
    const sheetCount = Math.ceil(source.count / framesPerSheet)

    function paint() {
      if (disposed || previous === requested) return
      const sheet = sheets.get(Math.floor(requested / framesPerSheet))
      if (!context || !surface || !sheet?.complete || !sheet.naturalWidth) return
      const index = requested % framesPerSheet
      context.drawImage(sheet, index % sheetsAcross * source.width, Math.floor(index / sheetsAcross) * source.height, source.width, source.height, 0, 0, source.width, source.height)
      previous = requested
      surface.dataset.frame = String(previous)
    }

    function load(index: number) {
      if (index < 0 || index >= sheetCount || sheets.has(index) || failed.has(index)) return
      const image = new Image()
      image.decoding = 'async'
      sheets.set(index, image)
      image.onload = paint
      image.onerror = () => { failed.add(index); sheets.delete(index) }
      image.src = '/images/scroll/' + source.name + '-' + index + '.webp'
    }

    function update(amount: number, direction: number) {
      const frame = Math.round(amount * (source.count - 1))
      const sheet = Math.floor(frame / framesPerSheet)
      requested = frame
      load(sheet)
      load(sheet + direction)
      load(sheet - direction)
      for (const [index, image] of sheets) {
        if (Math.abs(index - sheet) <= 2) continue
        image.onload = null
        image.onerror = null
        sheets.delete(index)
      }
      if (progress.current) progress.current.value = amount
      paint()
    }

    const video = ScrollTrigger.create({
      trigger: section,
      start: 'top top+=64',
      end: 'bottom bottom',
      onEnter: self => update(self.progress, 1),
      onEnterBack: self => update(self.progress, -1),
      onRefresh: self => { if (self.isActive) update(self.progress, self.direction) },
      onUpdate: self => update(self.progress, self.direction),
    })

    const motion = gsap.matchMedia()
    motion.add('(min-width: 800px)', () => {
      gsap.from(visual, {
        clipPath: scene === 'tennis' ? 'inset(8% 0 13% 0)' : 'inset(5% 7%)',
        scale: scene === 'tennis' ? 1.055 : .965,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top 90%', end: 'top top+=64', scrub: true },
      })
      gsap.from(section.querySelector('.footage-copy h2'), {
        y: scene === 'tennis' ? 28 : 17,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top 93%', end: 'top top+=64', scrub: true },
      })
    })
    return () => {
      disposed = true
      video.kill()
      motion.revert()
      for (const image of sheets.values()) {
        image.onload = null
        image.onerror = null
      }
      delete surface.dataset.frame
    }
  }, [reduced, scene, source])

  return <section ref={root} id={info.id} className={'footage-scene footage-' + scene + (reduced ? ' footage-still' : '')}>
    <div className="shell footage-sticky">
      <div className="footage-copy">
        <p className="eyebrow mono">{info.label}</p>
        <h2>{info.heading}</h2>
        <p>{info.description}</p>
        {!reduced && <div className="footage-position"><label htmlFor={info.id + '-progress'}>Scroll to move through the footage</label><progress ref={progress} id={info.id + '-progress'} max={1} value={0} /></div>}
      </div>
      <figure className="footage-figure">
        <div className="footage-frame" ref={stage} style={{ aspectRatio: source.width + '/' + source.height }}>
          <img src={info.poster} alt={info.alt} width={source.width} height={source.height} loading="lazy" />
          {!reduced && <canvas ref={canvas} width={source.width} height={source.height} aria-hidden="true" />}
        </div>
        <figcaption>{info.caption}{scene === 'training' && <span className="footage-closing mono">CONSISTENCY COMPOUNDS.</span>}</figcaption>
      </figure>
    </div>
  </section>
}
