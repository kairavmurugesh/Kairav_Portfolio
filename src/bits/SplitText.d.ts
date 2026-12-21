import type { ComponentType } from "react"

declare const SplitText: ComponentType<{
  tag?: string
  text: string
  className?: string
  duration?: number
  delay?: number
  splitType?: string
  textAlign?: string
  rootMargin?: string
  mask?: string
  from?: import("gsap").TweenVars
  to?: import("gsap").TweenVars
  trigger?: string
}>
export default SplitText
