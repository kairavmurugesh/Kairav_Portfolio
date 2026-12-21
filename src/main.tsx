import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { gsap } from 'gsap'
import Portfolio, { Footer, GlobalGlow, Navbar } from './Portfolio'
import { ProjectDetail } from './Projects'
import { projects } from './ProjectVisual'
import './styles.css'
import { Analytics } from "@vercel/analytics/react"

if (/^\/projects\/?$/.test(location.pathname)) history.replaceState(history.state, '', '/#work')
const currentLocation = () => ({ path: location.pathname.replace(/\/+$/, ''), hash: location.hash })
let routeSequence = 0
const nextKey = () => Date.now() + ':' + routeSequence++
const restorePositions = new Map<string, number>()

function App() {
  const [route, setRoute] = useState(currentLocation)
  const project = projects.find(item => route.path === '/projects/' + item.slug)
  const home = route.path === ''

  useEffect(() => {
    document.title = home ? 'Kairav G.M.' : (project?.name ?? 'Page unavailable') + ' — Kairav G.M.'
  }, [project, home])

  useEffect(() => {
    let key = history.state?.portfolioKey || nextKey()
    history.replaceState({ ...history.state, portfolioKey: key }, '')
    const restoration = history.scrollRestoration
    history.scrollRestoration = 'manual'
    let running: ViewTransition | undefined
    let pending = false
    let transitionVersion = 0
    let position = scrollY
    let currentPath = currentLocation().path
    const samePageFocus = new Map<string, HTMLElement>()
    const record = () => { if (!pending) position = scrollY }
    const jump = (top: number, hash: string, focus = false) => {
      if (hash) {
        const anchor = document.getElementById(hash.slice(1))
        if (anchor) {
          if (focus) {
            if (!anchor.hasAttribute('tabindex')) anchor.tabIndex = -1
            anchor.focus({ preventScroll: true })
          }
          if (hash === '#page-top') window.scrollTo({ top: 0, behavior: 'instant' })
          else anchor.scrollIntoView({ behavior: 'instant' })
          return
        }
      }
      window.scrollTo({ top, behavior: 'instant' })
    }

    const onPop = () => {
      restorePositions.set(key, position)
      const samePage = location.pathname.replace(/\/+$/, '') === currentPath
      running?.skipTransition()
      pending = false
      transitionVersion++
      key = history.state?.portfolioKey || nextKey()
      history.replaceState({ ...history.state, portfolioKey: key }, '')
      const destination = currentLocation()
      if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' })
      flushSync(() => setRoute(destination))
      currentPath = destination.path
      const focusTarget = samePage
        ? samePageFocus.get(key)
        : document.querySelector<HTMLElement>('#main')
      if (focusTarget?.isConnected) focusTarget.focus({ preventScroll: true })
      const saved = restorePositions.get(key)
      jump(saved ?? 0, saved === undefined ? destination.hash : '')
      position = scrollY
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]')
      if (!link || link.target || link.hasAttribute('download')) return
      const url = new URL(link.href)
      if (url.origin !== location.origin) return
      if (/^\/projects\/?$/.test(url.pathname)) {
        url.pathname = '/'
        url.hash = 'work'
      }
      const destination = { path: url.pathname.replace(/\/+$/, ''), hash: url.hash }
      const samePage = destination.path === currentPath
      if (samePage && !destination.hash) return
      event.preventDefault()
      const slug = link.dataset.openProject
      const scope = link.closest('[data-transition-scope]')
      const from = slug && scope?.querySelector<HTMLElement>('[data-project-media="' + slug + '"]')
      const animated = !matchMedia('(prefers-reduced-motion: reduce)').matches
      if (pending) { running?.skipTransition(); pending = false }
      const version = ++transitionVersion
      const update = () => {
        if (version !== transitionVersion) return
        if (destination.hash !== location.hash || !samePage) {
          restorePositions.set(key, position)
          if (samePage) samePageFocus.set(key, link)
          key = nextKey()
          history.pushState({ portfolioKey: key }, '', url)
        }
        if (!samePage) {
          window.scrollTo({ top: 0, behavior: 'instant' })
          flushSync(() => setRoute(destination))
          currentPath = destination.path
          if (!destination.hash) document.querySelector<HTMLElement>('#main')?.focus({ preventScroll: true })
        }
        jump(0, destination.hash, true)
        if (samePage && document.activeElement instanceof HTMLElement) samePageFocus.set(key, document.activeElement)
        position = scrollY
        pending = false
      }

      running?.skipTransition()
      if (from && animated && document.startViewTransition) {
        const original = from.style.viewTransitionName
        from.style.viewTransitionName = 'media-' + slug
        pending = true
        running = document.startViewTransition(update)
        void running.finished.catch(() => {}).finally(() => { from.style.viewTransitionName = original })
      } else {
        update()
        const main = document.getElementById('main')
        if (animated && !samePage && main) gsap.fromTo(main, { opacity: .76 }, { opacity: 1, duration: .24, ease: 'power2.out', clearProps: 'opacity', overwrite: true })
      }
    }

    const initial = requestAnimationFrame(() => {
      if (location.hash) jump(0, location.hash)
      position = scrollY
    })
    window.addEventListener('scroll', record, { passive: true })
    window.addEventListener('popstate', onPop)
    document.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(initial)
      history.scrollRestoration = restoration
      window.removeEventListener('scroll', record)
      window.removeEventListener('popstate', onPop)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <GlobalGlow />
    {home ? <Portfolio /> : <>
      <Navbar detail />
      {project ? <ProjectDetail key={project.slug} project={project} /> :
        <main id="main" className="shell detail-page missing" tabIndex={-1}><div className="eyebrow mono">404</div><h1>Page unavailable.</h1><p>This page may have moved. You can find the current projects in the portfolio.</p><a className="button button-primary" href="/#work">Explore the projects</a></main>}
      <Footer />
    </>}
  </>
}

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <Analytics />
  </>
)