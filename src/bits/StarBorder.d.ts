import type { ComponentType, ReactNode } from "react"

declare const StarBorder: ComponentType<{
  as?: "a"
  href?: string
  target?: string
  rel?: string
  children: ReactNode
  color?: string
  trailColor?: string
  glow?: number
  radius?: number
}>
export default StarBorder
