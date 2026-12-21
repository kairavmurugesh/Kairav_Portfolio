import { useEffect, useRef, useState } from 'react'
import { AudioLines, Focus, ScanLine } from 'lucide-react'
import { Heading } from './Motion'
import type { Project } from './ProjectVisual'

export function DemoVideo({ project, source = project.video, poster = project.image, label = project.name, startAt = 0 }: { project: Project; source?: string; poster?: string | null; label?: string; startAt?: number }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState<string>()
  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) video.pause() })
    observer.observe(video)
    const onVisibility = () => { if (document.hidden) video.pause() }
    document.addEventListener('visibilitychange', onVisibility)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility) }
  }, [source])
  return source && <><video key={source} className={'case-video video-' + project.art} ref={ref} controls muted playsInline onPlay={event => {
    const playing = event.currentTarget
    document.querySelectorAll<HTMLVideoElement>('.case-video').forEach(video => { if (video !== playing) video.pause() })
  }} preload={startAt ? "metadata" : "none"} onLoadedMetadata={event => { if (startAt) event.currentTarget.currentTime = startAt }} poster={poster ?? undefined} aria-label={label + ' demonstration recording'} src={source} onError={() => setFailed(source)} />{failed === source && <p role="status">The recording couldn’t load. <a href={source}>Open the video file</a></p>}</>
}

export function InteractionSketch({ project }: { project: Project }) {
  const [value, setValue] = useState(50)
  const [mode, setMode] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [page, setPage] = useState(1)
  const [step, setStep] = useState(0)
  const arming = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(arming.current), [])
  function arm() {
    clearTimeout(arming.current)
    setMode(true)
    arming.current = window.setTimeout(() => setMode(false), 7000)
  }
  const legend = project.art === 'driving' ? 'Camera → landmarks → steering'
    : project.art === 'audio' ? 'Double nod → Seek Mode → turn'
      : project.art === 'reading' ? 'Read → gesture → navigate' : 'Camera → input → game loop'
  const modes = ['Camera frame', 'Hand landmarks', 'Game control']
  return <section className={'interaction-sketch sketch-' + project.art} aria-label={project.name + ' interaction model'}>
    <span className="mono">Illustrative simulation</span><h3>{legend}</h3>
    {project.art === 'driving' ? <>
      <div className="steering-diagram" aria-hidden="true"><ScanLine size={38} /><div className="steering-wheel" style={{ transform: 'rotate(' + (value - 50) * 1.6 + 'deg)' }}>━</div></div>
      <label>Simulated steering <input type="range" min="0" max="100" value={value} onChange={event => setValue(Number(event.target.value))} /></label>
      <output>{value < 45 ? 'Left' : value > 55 ? 'Right' : 'Centred'}</output>
    </> : project.art === 'audio' ? <>
      <AudioLines size={47} strokeWidth={1.3} aria-hidden="true" /><progress value={seconds} max={120} aria-label="Simulated playback" />
      <output aria-live="polite">{mode ? 'Seek Mode active' : 'Locked'} · {seconds}s</output>
      <div className="sketch-actions"><button type="button" onClick={arm}>Simulate double nod</button><button type="button" disabled={!mode} onClick={() => setSeconds(value => Math.max(0, value - 10))}>Turn left</button><button type="button" disabled={!mode} onClick={() => setSeconds(value => Math.min(120, value + 10))}>Turn right</button></div>
    </> : project.art === 'reading' ? <>
      <div className="paper-diagram"><Focus size={22} /><span className="mono">Study document</span><strong>Page {page}</strong><i /><i /><i /></div>
      <div className="sketch-actions"><button type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>Scroll up</button><button type="button" disabled={page === 3} onClick={() => setPage(page + 1)}>Scroll down</button></div>
    </> : <>
      <div className="arcade-diagram" aria-hidden="true"><i style={{ translate: step * 65 + 'px 0' }} /></div>
      <div className="sketch-actions">{modes.map((label, i) => <button type="button" key={label} aria-pressed={step === i} onClick={() => setStep(i)}>{label}</button>)}</div><output>{modes[step]}</output>
    </>}
  </section>
}

const arcadeModes = [
  { title: 'Basketball machine', asset: 'vision-arcade' },
  { title: 'Punching ring', asset: 'arcade-punching' },
  { title: 'Arcade darts', asset: 'arcade-darts' },
]

function ArcadeRecordings({ project }: { project: Project }) {
  const [active, setActive] = useState(0)
  const { title, asset } = arcadeModes[active]
  return <div>
    <div className="project-filters" aria-label="Choose recorded game">{arcadeModes.map((item, i) =>
      <button key={item.asset} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{item.title}</button>)}</div>
    <DemoVideo project={project} label={title} source={'/images/projects/chapters/' + asset + '.mp4'} poster={'/images/projects/chapters/' + asset + '-1.webp'} />
  </div>
}

export function CaseNarrative({ project }: { project: Project }) {
  const health = project.art === 'health'
  return <>
    <section className="case-section case-origin"><span className="mono">01 / Origin</span><Heading as="h2" text={health ? 'I HAD THE NUMBERS. I WANTED THE CONTEXT.' : 'THE QUESTION BEHIND THE BUILD.'} /><p>{project.description}</p><p>{project.motivation}</p><div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div></section>
    {!health && <section className="case-section"><span className="mono">02 / Interaction</span><h2>FROM SIGNAL TO ACTION.</h2><InteractionSketch project={project} /></section>}
    <section className="case-section case-engineering"><span className="mono">03 / Engineering</span><Heading as="h2" text={health ? 'HOW KAI WORKS.' : 'HOW IT WORKS.'} /><p>{project.implementation}</p>
      {health && <div className="weight-row">{[['HRV', 35], ['Sleep', 35], ['Resting heart rate', 25], ['Blood oxygen', 5]].map(([name, weight]) => <div key={name}><strong>{weight}%</strong><span>{name}</span></div>)}</div>}
      <ol className="decision-list">{project.decisions?.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
      <h3>Limitations and learning</h3><p>{project.challenge}</p>
    </section>
    <section className="case-section case-recording"><span className="mono">04 / Recorded demonstration</span><Heading as="h2" text={health ? 'MEET KAI.' : 'SEE IT IN ACTION.'} />{project.art === 'arcade' ? <ArcadeRecordings project={project} /> : <DemoVideo project={project} source={'/images/projects/chapters/' + (health ? 'kai-demo' : project.slug) + '.mp4'} poster={'/images/projects/chapters/' + (health ? 'kai-demo' : project.slug) + '-1.webp'} />}</section>
  </>
}
