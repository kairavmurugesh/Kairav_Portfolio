import { useEffect, useRef, useState, type AnchorHTMLAttributes, type PointerEvent, type ReactNode } from 'react'
import SplitText from './bits/SplitText'
import AnimatedContent from './bits/AnimatedContent'

export function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const change = () => setMatches(media.matches)
    change()
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [query])
  return matches
}

export function Reveal({ children, stagger = 0, immediate = false }: { children: ReactNode; stagger?: number; immediate?: boolean }) {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  return reduced ? <div>{children}</div> : <AnimatedContent distance={11} duration={0.35} initialOpacity={0.65} stagger={stagger} trigger={immediate ? 'mount' : 'scroll'}>{children}</AnimatedContent>
}

export function Heading({ as: Tag, text, className, immediate = false }: { as: 'h1' | 'h2' | 'h3'; text: string; className?: string; immediate?: boolean }) {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  return reduced ? <Tag className={className}>{text}</Tag> : <SplitText tag={Tag} text={text} className={className} textAlign="left" duration={0.42} delay={26} splitType="words" rootMargin="0px" mask="words" trigger={immediate ? 'load' : 'view'} />
}

const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
export function Scramble({ text }: { text: string }) {
  const [value, setValue] = useState(text)
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  function animate() {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    function step(now: number) {
      const tick = Math.floor((now - start) / 35)
      const resolved = Math.floor(tick * text.length / 7)
      setValue(Array.from(text, (char, index) => index < resolved || !/[a-z]/i.test(char) ? char : glyphs[(index * 7 + tick * 17) % glyphs.length]).join(''))
      if (tick < 7) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }
  return <span className="scramble" onPointerEnter={animate}><span className="sr-only">{text}</span><span aria-hidden="true">{value}</span></span>
}

function useMagneticHandlers() {
  const enabled = useMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  return {
    onPointerMove(event: PointerEvent<HTMLElement>) {
      if (!enabled || event.pointerType === 'touch') return
      const target = event.currentTarget
      const box = target.getBoundingClientRect()
      target.style.setProperty('--mx', Math.min(8, Math.max(-8, (event.clientX - box.left - box.width / 2) * .12)) + 'px')
      target.style.setProperty('--my', Math.min(6, Math.max(-6, (event.clientY - box.top - box.height / 2) * .2)) + 'px')
    },
    onPointerLeave(event: PointerEvent<HTMLElement>) {
      event.currentTarget.style.removeProperty('--mx')
      event.currentTarget.style.removeProperty('--my')
    },
  }
}

export function MagneticLink({ children, className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const handlers = useMagneticHandlers()
  return <a {...props} {...handlers} className={'magnetic ' + className}><span className="magnetic-inner">{children}</span></a>
}

export function MagneticSurface({ children }: { children: ReactNode }) {
  const handlers = useMagneticHandlers()
  return <div {...handlers} className="magnetic-surface">{children}</div>
}
