import { Fingerprint, ScanLine, Gamepad2, Activity } from 'lucide-react'
import data from './data/projects.json'

export type Project = Omit<(typeof data)[number], 'image'> & { image: string | null; alt?: string; interaction?: string; placeholder?: string; decisions?: string[][]; challenge?: string; video?: string; gallery?: { image: string; alt: string }[] }
export const projects: Project[] = data
export const projectPath = (project: Project) => '/projects/' + project.slug + '/'
const glyphs = { driving: Fingerprint, reading: ScanLine, arcade: Gamepad2, health: Activity }

export function ProjectVisual({ project, preview = false }: { project: Project; preview?: boolean }) {
  const Icon = glyphs[project.art as keyof typeof glyphs] ?? ScanLine
  const firstFrame = project.art === 'health' ? 3.84 : 0
  const recording = '/images/projects/chapters/' + (project.art === 'health' ? 'kai-demo' : project.slug)
  const media = preview && project.video ? recording + '-1.webp' : project.image ?? project.placeholder
  return <div className={'project-visual ' + (media ? 'screenshot' : 'project-art ' + project.art)} data-project-media={project.slug}>
    {media ? <div className="media-inner">
      <img loading="lazy" decoding="async" src={media} alt={preview ? 'Frame from the ' + project.name + ' recording' : project.alt ?? project.name + ' screenshot'} />
      {preview && project.video && <video data-gallery-video={recording + '.mp4'} muted loop playsInline preload="none"
        onLoadedMetadata={event => { if (firstFrame) event.currentTarget.currentTime = firstFrame }}
        onTimeUpdate={event => { if (event.currentTarget.currentTime < firstFrame) event.currentTarget.currentTime = firstFrame }}
        onPlaying={event => { event.currentTarget.dataset.playing = 'true' }}
        onPause={event => { delete event.currentTarget.dataset.playing }}
        onError={event => { delete event.currentTarget.dataset.playing }} aria-hidden="true" />}
    </div> : <div className="media-inner placeholder-inner">
      <div className="art-grid" aria-hidden="true" />
      <Icon className="project-glyph" aria-hidden="true" strokeWidth={.75} />
      <span className="art-label mono"><i /> Screenshot placeholder</span>
      <span className="art-tag mono">{project.area}</span>
    </div>}
  </div>
}
