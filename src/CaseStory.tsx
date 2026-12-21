import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { DemoVideo } from './CaseStudy'
import { useMedia } from './Motion'
import type { Project } from './ProjectVisual'

gsap.registerPlugin(ScrollTrigger)

const chapters: Record<string, { intro: string; steps: [string, string, string?][] }> = {
  health: {
    intro: 'I built KAI to turn the health data I already collected into context I could use.',
    steps: [
      ['Today / Overview', 'Recovery, sleep, stress, and strain meet in one daily view.', 'today'],
      ['Recovery', 'Read the score alongside the signals and personal baselines that inform it.', 'recovery'],
      ['Sleep', 'Compare sleep stages, duration, and timing in one place.', 'sleep'],
      ['Stress', 'Review an experimental stress indicator alongside its supporting signals.', 'stress'],
      ['Strain', 'Put activity in context alongside steps, workouts, and the day’s target.', 'strain'],
      ['Sleep Target', 'The calculator uses recent sleep and available signals to adjust its guidance. The related Sleep screen is shown here.', 'sleep'],
      ['Heart', 'See heart-rate information and related measurements together.', 'heart'],
    ],
  },
  driving: {
    intro: 'Vision Driving turns webcam input into steering for a browser driving game.',
    steps: [
      ['Camera input', 'Webcam frames supply the input for steering.'],
      ['Hand landmarks', 'The tracker finds hand landmarks in each usable frame.'],
      ['Steering signal', 'The angle of the hands becomes a steering input, with smoothing to reduce jitter.'],
      ['Gameplay response', 'The game applies steering to the car while the camera continues tracking.'],
    ],
  },
  audio: {
    intro: 'Kinetic Audio uses deliberate head gestures to seek within audio while the iOS demo is in the foreground.',
    steps: [
      ['Detect a gesture', 'Motion readings are checked for a deliberate double nod.'],
      ['Unlock Seek Mode', 'A recognized double nod opens a seven-second window for seeking.'],
      ['Seek in the timeline', 'A left or right turn steps playback backward or forward by ten seconds.'],
      ['Relock the controls', 'Seek Mode expires automatically to avoid treating ordinary head movement as input.'],
    ],
  },
  reading: {
    intro: 'AirRead experiments with hands-free document navigation using a webcam.',
    steps: [
      ['Camera input', 'The webcam supplies frames while the document stays on screen.'],
      ['Hand tracking', 'Hand landmarks provide the input for recognizing a gesture.'],
      ['Gesture recognition', 'A deliberate movement becomes a navigation command.'],
      ['Page response', 'The reader applies the command to move through the document.'],
    ],
  },
  arcade: {
    intro: 'Vision Arcade explores how body and hand movements can become game inputs across three playable modes.',
    steps: [
      ['Basketball machine', 'A shooting gesture becomes the input for a basketball attempt.', 'vision-arcade'],
      ['Punching ring', 'Punch motions provide input for the ring game.', 'arcade-punching'],
      ['Arcade darts', 'A throwing gesture provides input for the dart game.', 'arcade-darts'],
    ],
  },
}

const assetRoot = '/images/projects/'
const footageRoot = assetRoot + 'chapters/'
const offsets: Record<string, number[]> = {
  driving: [1.28, 7.04, 13.44, 19.84],
  audio: [.97, 5.32, 10.16, 15],
  reading: [.84, 4.61, 8.79, 12.98],
}

export function CaseStory({ project, index }: { project: Project; index: number }) {
  const { intro, steps } = chapters[project.art]
  const [active, setActive] = useState(0)
  const section = useRef<HTMLElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const cinematic = useMedia('(min-width: 900px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)')
  const health = project.art === 'health'
  const arcade = project.art === 'arcade'
  const [label, description, asset] = steps[active]
  const [playStep, setPlayStep] = useState<number | null>(null)
  const clip = footageRoot + (arcade ? asset : project.slug)
  const startAt = offsets[project.art]?.[active] ?? 0
  const poster = health ? assetRoot + 'kai-' + asset + '.webp' : clip + '-' + (arcade ? 1 : active + 1) + '.webp'

  useLayoutEffect(() => {
    const root = section.current
    const visual = media.current
    if (!cinematic || !root || !visual) return
    const ctx = gsap.context(() => {
      const headerHeight = () => document.querySelector('.site-header')?.getBoundingClientRect().height ?? 65
      const update = (instance: ScrollTrigger) => {
        const next = Math.min(steps.length - 1, Math.floor(instance.progress * steps.length))
        setActive(next)
        setPlayStep(current => current === next ? current : null)
      }
      trigger.current = ScrollTrigger.create({
        trigger: root,
        start: () => 'top ' + headerHeight(),
        end: () => '+=' + Math.max(1, root.offsetHeight - root.firstElementChild!.clientHeight),
        onUpdate: update,
        onRefresh: update,
      })
      gsap.timeline({ scrollTrigger: {
        trigger: root, start: 'top 26%', end: () => 'top ' + headerHeight(), scrub: .18,
      } })
        .fromTo(visual, { clipPath: 'inset(2.5% round 5px)', scale: .985 }, { clipPath: 'inset(0% round 2px)', scale: 1.015, ease: 'none' })
        .to(visual, { scale: 1, ease: 'none' })
    }, root)
    return () => { ctx.revert(); trigger.current = null }
  }, [cinematic, steps.length])

  function choose(index: number) {
    if (index < 0 || index >= steps.length) return
    setPlayStep(null)
    setActive(index)
    const story = trigger.current
    if (cinematic && story) window.scrollTo({ top: story.start + (story.end - story.start) * ((index + .42) / steps.length), behavior: 'instant' })
  }

  return <section ref={section} className={'case-story' + (cinematic ? ' case-story-scroll' : '')} aria-labelledby="case-headline" data-step={active + 1} style={{ '--case-steps': steps.length } as CSSProperties}>
    <div className="case-story-stage">
      <div className="case-story-copy">
        <header>
          <p className="mono case-story-index">{String(index + 1).padStart(2, '0')} / {project.area}</p>
          <p className="project-detail-name">{project.name}{project.status && ' / ' + project.status}</p>
          <h1 id="case-headline">{project.headline}</h1>
          <p className="case-story-intro">{intro}</p>
        </header>
        <div className="case-story-step">
          <p className="mono">{health ? 'A CLOSER LOOK AT KAI.' : 'ENGINEERING WALKTHROUGH'}</p>
          <div aria-live={cinematic ? 'off' : 'polite'}>
            <h2>{label}</h2>
            <p>{description}</p>
          </div>
        </div>
        <div className="case-story-controls" aria-label="Walkthrough steps">
          <button type="button" aria-label="Previous step" disabled={active === 0} onClick={() => choose(active - 1)}><ArrowLeft size={17} /></button>
          <progress max={steps.length} value={active + 1} aria-label="Walkthrough progress" />
          <span className="mono" aria-hidden="true">{active + 1} / {steps.length}</span>
          <button type="button" aria-label="Next step" disabled={active + 1 === steps.length} onClick={() => choose(active + 1)}><ArrowRight size={17} /></button>
        </div>
        <div className="case-story-select" aria-label="Jump to a step">{steps.map(([name], index) =>
          <button key={name} type="button" aria-pressed={index === active} onClick={() => choose(index)}>{name}</button>)}
        </div>
      </div>
      <figure className={'case-story-figure case-story-' + project.art}>
        <div className="case-story-media" data-project-media={project.slug} style={{ viewTransitionName: 'media-' + project.slug }}>
          <div ref={media} className="case-story-frame">
            {!health && playStep === active
              ? <DemoVideo project={project} source={clip + '.mp4'} poster={poster} label={label} startAt={startAt} />
              : <img src={poster} alt={health ? 'KAI ' + (active === 5 ? 'Sleep' : label) + ' screen' : 'Frame from the ' + (arcade ? label : project.name) + ' recording'} />}
          </div>
        </div>
        <figcaption><span>{health ? active === 5 ? 'Related screen · Sleep' : 'KAI app screen · ' + label : 'Original recording · ' + (arcade ? label : project.name)}</span>
          {!health && <button type="button" onClick={() => setPlayStep(playStep === active ? null : active)}>{playStep === active ? 'Show frame' : 'Open recording'}</button>}
        </figcaption>
      </figure>
    </div>
  </section>
}
