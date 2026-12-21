import { lazy, Suspense, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { FaJava, FaPython, FaReact, FaSwift, FaHtml5, FaCss3, FaGitAlt, FaGithub } from 'react-icons/fa'
import { SiJavascript, SiOpencv, SiMediapipe, SiFlask, SiStreamlit, SiEspressif, SiXcode } from 'react-icons/si'
import { about, profile, skills } from './data/profile'
import { Heading, MagneticLink, MagneticSurface, Reveal, Scramble, useMedia } from './Motion'
import { ProjectGallery } from './Projects'
import { projectPath, projects } from './ProjectVisual'
import { Timeline, Workbench, useScrollScenes } from './Scenes'
import { ScrollFootage } from './ScrollFootage'

const Lanyard = lazy(() => import('./bits/Lanyard'))
const LetterGlitch = lazy(() => import('./bits/LetterGlitch'))
const GlowCursor = lazy(() => import('./bits/GlowCursor'))
const LogoLoop = lazy(() => import('./bits/LogoLoop'))
const LaserFlow = lazy(() => import('./bits/LaserFlow'))
const ParticleText = lazy(() => import('./bits/ParticleText'))
import StarBorder from './bits/StarBorder'


const navigation = [['Home', 'home'], ['About', 'about'], ['Projects', 'work'], ['Skills', 'skills'], ['Journey', 'journey'], ['Beyond Code', 'beyond'], ['Contact', 'contact']]
const technologies: [string, ComponentType<{ size?: number }>][] = [
  ['Python', FaPython], ['Java', FaJava], ['JavaScript', SiJavascript], ['Swift', FaSwift], ['HTML', FaHtml5], ['CSS', FaCss3],
  ['OpenCV', SiOpencv], ['MediaPipe', SiMediapipe], ['React', FaReact], ['Streamlit', SiStreamlit], ['Flask', SiFlask],
  ['ESP32', SiEspressif], ['Git', FaGitAlt], ['GitHub', FaGithub], ['Xcode', SiXcode],
]
const logos = technologies.map(([title, Icon]) => ({ title, node: <Icon size={31} />, ariaLabel: title }))

function Viewport({ children, fallback, distance = '180px', persistent = true }: { children: ReactNode; fallback: ReactNode; distance?: string; persistent?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting && persistent) observer.disconnect()
    }, { rootMargin: distance })
    observer.observe(element)
    return () => observer.disconnect()
  }, [distance, persistent])
  return <div className="viewport-slot" ref={ref}>{visible ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}</div>
}

const sectionOrder = ['About', 'Selected work', 'Technologies', 'Journey', 'Achievements', 'Beyond code', 'In focus', 'Contact']

function SectionHeading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  if (label === 'About') return <header className="section-heading"><Reveal><div className="eyebrow mono"><span className="section-number">01</span> / {label}</div></Reveal><h2>{title}</h2></header>
  const number = String(sectionOrder.indexOf(label) + 1).padStart(2, '0')
  return <header className="section-heading">
    <Reveal><div className="eyebrow mono"><span className="section-number">{number}</span> / {label}</div></Reveal>
    <Heading as="h2" text={title} />
    {children && <Reveal><p>{children}</p></Reveal>}
  </header>
}

export function Navbar({ detail = false }: { detail?: boolean }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    if (detail) return
    const update = () => {
      let section = 'home'
      for (const [, id] of navigation) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.37) section = id
      }
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 5) section = 'contact'
      setActive(section)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [detail])
  return <header className="site-header" id="page-top">
    <div className="nav-inner shell" onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); document.getElementById('menu-toggle')?.focus() } }}>
      <a className="brand" href={detail ? '/' : '#home'} aria-label="Kairav G.M., home">Kairav G.M.</a>
      <nav id="primary-nav" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main">
        {navigation.map(([label, id]) => <a key={id} href={(detail ? '/' : '') + '#' + id} aria-current={!detail && active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        <a href="/projects/" onClick={() => setOpen(false)} aria-current={detail && location.pathname.replace(/\/$/, '') === '/projects' ? 'page' : undefined}>All Projects</a>
      </nav>
      <a className="nav-cta" href={(detail ? '/' : '') + '#contact'}>Connect <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" id="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

export function Footer() {
  return <footer className="shell footer"><a className="brand" href="/#home" aria-label="Home">Kairav G.M.</a><span>© {new Date().getFullYear()} Kairav G.M.</span><a href="#page-top">Back to top <span aria-hidden="true">↑</span></a></footer>
}

function Hero() {
  return <section className="hero shell hero-editorial" id="home">
    <div className="hero-intro">
      <p className="eyebrow mono">Kairav G.M. / Engineering portfolio</p>
      <h1 aria-label="EVERYTHING STARTS WITH WHY."><span>Everything</span> <span>starts with</span> <span>why<em>.</em></span></h1>
      <p className="hero-subtitle">I’m a Computer Science Engineering student at Woxsen University, building across software, computer vision, native iOS, and interactive systems.</p>
      <div className="hero-actions"><MagneticLink className="button button-primary" href="#work">Explore selected work <ArrowDown size={16} /></MagneticLink></div>
    </div>
    <figure className="hero-portrait"><img src="/images/personal/portrait.webp" width="1100" height="1100" fetchPriority="high" alt="Kairav G.M. in a black suit and tie" /><figcaption className="mono">Portrait / Kairav G.M.</figcaption></figure>
  </section>
}

function About({ motion }: { motion: boolean }) {
  const card = <img className="static-id" src={profile.cardFront} alt="Kairav G.M.’s portfolio ID with formal portrait and Woxsen University details" width="600" height="860" loading="lazy" />
  return <div className="paper about-band"><section className="section shell about-editorial" id="about">
    <div className="about-main"><SectionHeading label="About" title="A little about me." />
      <div className="prose about-prose">{about.map(text => <p key={text}>{text}</p>)}</div></div>
    <figure className="id-figure about-id">
      <div className="id-stage">{motion ? <Viewport fallback={card} persistent={false}><div className="id-composite">{card}<Lanyard frontImage={profile.cardFront} backImage={profile.cardBack} strapColor="#212124" cardColor="#1c1c1e" finish="matte" metal="graphite" gravity={1} damping={0.57} elasticity={0.42} breeze={0.09} size={0.55} strapLength={0.24} intro={false} /></div></Viewport> : card}</div>
      <figcaption>{motion ? 'Pull and release to swing. Tap to flip.' : 'Kairav G.M. · Woxsen University'}</figcaption>
    </figure>
  </section></div>
}

function Work() {
  return <section className="section shell" id="work">
    <div className="work-header">
      <SectionHeading label="Selected work" title="Things I've Built.">A collection of experiments, applications, and interactive experiences that reflect my curiosity about what technology can do.</SectionHeading>
      <MagneticLink className="button button-quiet" href="/projects/"><Scramble text="View All Projects" /><ArrowUpRight size={16} /></MagneticLink>
    </div>
    <ProjectGallery />
  </section>
}

function Skills({ reduced }: { reduced: boolean }) {
  const [skill, setSkill] = useState('SwiftUI')
  const skillsToProjects = ['SwiftUI', 'HealthKit', 'MediaPipe', 'OpenCV', 'React', 'Core Motion']
  const related = projects.filter(project => project.stack.some(item => item === skill || item.startsWith(skill + ' ')))
  const staticLogos = <div className="static-logos">{technologies.map(([title, Icon]) => <span key={title} title={title}><Icon size={27} /><span className="sr-only">{title}</span></span>)}</div>
  return <section className="section shell" id="skills">
    <SectionHeading label="Technologies" title="The Tools Behind My Ideas.">Technologies I've worked with while exploring software engineering and intelligent systems.</SectionHeading>
    <div className="tech-loop">{reduced ? staticLogos : <Viewport fallback={staticLogos}><LogoLoop logos={logos} speed={34} logoHeight={32} gap={62} hoverSpeed={0} fadeOut scaleOnHover labels="hover" intro={false} ariaLabel="Technology logos" /></Viewport>}</div>
    <div className="skills-grid">{skills.map(skill => <article key={skill.title}><Reveal><h3>{skill.title}</h3><p>{skill.tech}</p></Reveal></article>)}</div>
    <div className="skill-connections"><div className="project-filters" aria-label="Choose a technology">{skillsToProjects.map(name => <button type="button" aria-pressed={skill === name} key={name} onClick={() => setSkill(name)}>{name}</button>)}</div>
    <ul aria-live="polite">{related.map(project => <li key={project.slug}><a href={projectPath(project)}>{project.name} <ArrowUpRight size={15} /></a></li>)}</ul></div>
  </section>
}

const certificateAlt = 'Woxsen University Certificate of Academic Excellence awarding Kairav G.M. second rank, first-year B.Tech BIC, 2025–26, with a CGPA of 9.27.'

function AcademicExhibit() {
  const certificate = useRef<HTMLDialogElement>(null)
  const [opened, setOpened] = useState(false)
  function open() {
    setOpened(true)
    certificate.current?.showModal()
  }
  return <section className="academic-exhibit" id="achievements" aria-labelledby="rank-heading">
    <div className="academic-copy">
      <p className="eyebrow mono">Academic Excellence / 2025–26</p>
      <div className="rank-figure" aria-hidden="true">02<span>.</span></div>
      <h3 id="rank-heading">SECOND RANK</h3>
      <p className="rank-score"><strong>9.27</strong> / 10 CGPA</p>
      <p>Woxsen University recognized my first-year performance in B.Tech Blockchain, IoT &amp; Cybersecurity.</p>
    </div>
    <figure className="certificate-figure">
      <button type="button" onClick={open} aria-label="Enlarge the Academic Excellence certificate">
        <img src="/images/academic-excellence-clean.webp" alt={certificateAlt} width="1350" height="1024" fetchPriority="low" />
        <span>View certificate <ArrowUpRight size={17} /></span>
      </button>
      <figcaption className="mono">Woxsen University · Certificate of Academic Excellence</figcaption>
    </figure>
    <dialog ref={certificate} className="certificate-viewer" aria-label="Academic Excellence certificate">
      <form method="dialog"><a href="/images/academic-excellence-clean-full.webp" target="_blank" rel="noreferrer">Open full-resolution image <ArrowUpRight size={15} /></a><button type="submit" autoFocus>Close <X size={17} /></button></form>
      {opened && <img src="/images/academic-excellence-clean-full.webp" alt={certificateAlt} />}
    </dialog>
  </section>
}

function Journey() {
  return <section className="section shell" id="journey">
    <SectionHeading label="Journey" title="Still Becoming.">From starting at Woxsen to exploring what engineering can do.</SectionHeading>
    <Timeline />
    <AcademicExhibit />
  </section>
}

function Exploring() {
  return <section className="section shell" id="exploring">
    <SectionHeading label="In focus" title="What I'm Curious About Right Now." />
    <Workbench />
  </section>
}

function Contact({ reduced }: { reduced: boolean }) {
  const effects = useMedia('(min-width: 800px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  const finale = "LET'S BUILD SOMETHING."
  const still = <p className="finale-still">{finale}</p>
  const target = profile.email ? 'mailto:' + profile.email : profile.linkedin
  const content = <div className="contact-content">
    <SectionHeading label="Contact" title="LET'S BUILD SOMETHING THAT MATTERS.">I'm always interested in thoughtful ideas, interesting technical challenges, and opportunities to create something useful.</SectionHeading>
    {reduced ? <a className="button button-primary" href={target}>Get in Touch <ArrowUpRight size={17} /></a> : <MagneticSurface><StarBorder as="a" href={target} {...(!profile.email ? { target: '_blank', rel: 'noreferrer' } : {})} color="#c6f432" trailColor="#c6f432" glow={0.32} radius={2}><span>Get in Touch <ArrowUpRight size={17} /></span></StarBorder></MagneticSurface>}
    <div className="social-links">
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
      <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
      {profile.email ? <a href={'mailto:' + profile.email}><Mail size={17} /> {profile.email}</a> : <span><Mail size={17} /> Email pending</span>}
    </div>
  </div>
  return <section className="section shell" id="contact">
    <div className="contact-finale">
      {effects && <div className="contact-grain" aria-hidden="true"><Viewport fallback={null} persistent={false}><LetterGlitch glitchColors={['#ffffff','#a0a0a0','#c6f432']} baseColor="#ffffff" fontSize={14} density={0.62} baseOpacity={0.08} glitchAmount={0.12} speed={0.24} flow={0.25} interactive={false} clickEffect="none" dpr={1} intro={false} /></Viewport></div>}
      {effects && <div className="contact-laser" aria-hidden="true"><Viewport fallback={null} persistent={false}><LaserFlow color="#c6f432" intensity={0.7} beamPosition={0.74} beamWidth={0.8} flare={0.55} spread={0.7} spill={0.6} fog={0.06} dust={0.16} streaks={0.35} dots={0.35} pulse={0.4} speed={0.55} mouseInteraction={false} intro={false} /></Viewport></div>}
      {effects ? <Viewport fallback={still}><ParticleText text={finale} color="#ffffff" highlightColor="#c6f432" scatter={70} gatherDuration={620} stagger={160} pointerRepel={17} repelRadius={83} burstStrength={0.38} idleDrift={0.12} fontSize="clamp(2rem, 6vw, 6.4rem)" glow={false} /></Viewport> : still}
    </div>
    {content}
  </section>
}

export function GlobalGlow() {
  const enabled = useMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  if (!enabled) return null
  return <div className="global-glow" aria-hidden="true"><Suspense fallback={null}><GlowCursor color="#c6f432" theme="light" blendMode="normal" intensity={0.47} trailWidth={2} linger={0.8} glow={0.48} hotspot={0.35} followSpeed={0.65} clickBurst={false} quality="medium" maxDevicePixelRatio={1} /></Suspense></div>
}

export default function Portfolio() {
  useScrollScenes()
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  return <>
    <Navbar />
    <main id="main" tabIndex={-1}><Hero /><About motion={!reduced} /><Work /><Skills reduced={reduced} /><Journey /><ScrollFootage scene="tennis" /><ScrollFootage scene="training" /><Exploring /><Contact reduced={reduced} /></main>
    <Footer />
  </>
}
