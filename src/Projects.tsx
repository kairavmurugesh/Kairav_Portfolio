import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react'
import { Heading, MagneticLink, Scramble, useMedia } from './Motion'
import { ProjectVisual, projectPath, projects, type Project } from './ProjectVisual'

import { CaseNarrative } from './CaseStudy'
import { CaseStory } from './CaseStory'
const ElectricBorder = lazy(() => import('./bits/ElectricBorder'))

function Stack({ project }: { project: Project }) {
  return <div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
}

function ProjectAction({ project }: { project: Project }) {
  return <MagneticLink className="button button-primary" href={projectPath(project)} data-open-project={project.slug}><Scramble text="View Project" /><ArrowUpRight size={16} /></MagneticLink>
}

function useCenteredVideo(results: Project[], enabled: boolean) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!enabled || !root.current) return
    const videos = [...root.current.querySelectorAll<HTMLVideoElement>('[data-gallery-video]')]
    const visible = new Set<HTMLVideoElement>()
    let active: HTMLVideoElement | undefined
    let frame = 0

    function select() {
      frame = 0
      const center = window.innerHeight / 2
      const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0
      let winner: HTMLVideoElement | undefined
      let closest = Infinity
      if (!document.hidden) for (const video of visible) {
        const { top, bottom, height } = video.getBoundingClientRect()
        const visibleHeight = Math.min(bottom, window.innerHeight) - Math.max(top, header)
        if (visibleHeight < Math.min(height * .45, window.innerHeight * .33)) continue
        const distance = Math.abs((top + bottom) / 2 - center)
        if (distance < closest || (distance === closest && video === active)) {
          closest = distance
          winner = video
        }
      }
      if (winner === active) return
      active?.pause()
      active = winner
      if (winner) {
        if (!winner.hasAttribute('src')) winner.src = winner.dataset.galleryVideo!
        void winner.play().catch(() => {})
      }
    }

    const schedule = () => { if (!frame) frame = requestAnimationFrame(select) }
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement
        if (isIntersecting) visible.add(video)
        else visible.delete(video)
      }
      schedule()
    })
    videos.forEach(video => observer.observe(video))
    const visibility = () => {
      if (document.hidden) {
        active?.pause()
        active = undefined
      } else schedule()
    }
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      videos.forEach(video => video.pause())
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [results, enabled])
  return root
}

function ProjectRows({ results, indexPage = false }: { results: Project[]; indexPage?: boolean }) {
  const motion = useMedia('(prefers-reduced-motion: no-preference)')
  const [paused, setPaused] = useState(false)
  const [highlight, setHighlight] = useState(false)
  const root = useCenteredVideo(results, motion && !paused)
  return <>
    {motion && <div className="project-playback"><button type="button" onClick={() => setPaused(value => !value)}>{paused ? 'Resume video previews' : 'Pause video previews'}</button></div>}
    <div ref={root} className="project-wall project-rows">{results.map(project => <article className="project-row" key={project.slug} data-transition-scope>
      <a className="project-row-media" href={projectPath(project)} data-open-project={project.slug} aria-label={'View ' + project.name}
        onFocus={project.art === 'health' ? () => setHighlight(true) : undefined}
        onBlur={project.art === 'health' ? () => setHighlight(false) : undefined}>
        <ProjectVisual project={project} preview />
        {motion && highlight && project.art === 'health' && <div className="electric-overlay" aria-hidden="true"><Suspense fallback={null}>
          <ElectricBorder color="#c6f432" chaos={0.19} spread={0.25} thickness={0.65} strands={2} glow={0.27} intensity={0.43} flicker={0.14} arcs={0} speed={0.7} borderRadius={0} intro={false}><div className="electric-size" /></ElectricBorder>
        </Suspense></div>}
      </a>
      <div className="project-row-copy">
        <div className="wall-meta mono"><span>{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>{indexPage ? project.categories.join(' · ') : project.area}{project.status && ' / ' + project.status}</div>
        <Heading as={indexPage ? 'h2' : 'h3'} text={project.name} immediate />
        <p className="exhibition-headline">{project.headline}</p>
        <p>{project.description}</p>
        <Stack project={project} /><ProjectAction project={project} />
      </div>
    </article>)}</div>
  </>
}

let lastFilter = 'All'

export function ProjectGallery() {
  return <ProjectRows results={projects} />
}

const filters = ['All', 'Computer Vision', 'Interactive Experiences', 'iOS']
export function AllProjects() {
  const [filter, setFilter] = useState(lastFilter)
  const results = useMemo(() => projects.filter(project => filter === 'All' || project.categories.includes(filter)), [filter])
  return <main className="shell detail-page all-projects" id="main" tabIndex={-1}>
    <header className="detail-heading"><div className="eyebrow mono">Project index</div><Heading as="h1" text="The Work." immediate /><p>A closer look at what I've been building.</p></header>
    <div className="project-filters" role="group" aria-label="Filter projects">{filters.map(item => <button type="button" key={item} aria-pressed={item === filter} onClick={() => { lastFilter = item; setFilter(item) }}>{item}</button>)}</div>
    <p className="sr-only" role="status">{results.length} projects</p>
    <ProjectRows results={results} indexPage />
  </main>
}

export function ProjectDetail({ project }: { project: Project }) {
  const index = projects.indexOf(project)
  return <main className="shell detail-page project-detail" id="main" tabIndex={-1}>
    <a className="back-link" href="/projects/"><ArrowLeft size={17} /> Back to All Projects</a>
    <CaseStory project={project} index={index} />
    <CaseNarrative project={project} />
    {project.repo && <a className="button button-primary" href={project.repo} target="_blank" rel="noreferrer"><Github size={19} /> View source on GitHub</a>}
    <nav className="related project-pagination" aria-label="Previous and next projects">
      {[{ project: projects[(index + projects.length - 1) % projects.length], label: 'Previous project' }, { project: projects[(index + 1) % projects.length], label: 'Next project' }].map(item =>
        <a key={item.label} href={projectPath(item.project)} data-open-project={item.project.slug} data-transition-scope><ProjectVisual project={item.project} /><span className="mono">{item.label}</span><strong>{item.project.name}</strong><ArrowUpRight size={18} /></a>)}
    </nav>
  </main>
}
