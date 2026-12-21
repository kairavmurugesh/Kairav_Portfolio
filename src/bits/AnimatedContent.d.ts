import type { ComponentType, ReactNode } from "react"

declare const AnimatedContent: ComponentType<{
  children: ReactNode
  distance?: number
  duration?: number
  initialOpacity?: number
  stagger?: number
  delay?: number
  trigger?: string
}>
export default AnimatedContent
