import type { ComponentType, ReactNode } from "react"

declare const LogoLoop: ComponentType<{
  logos: { title: string
  node: ReactNode
  ariaLabel: string }[]
  speed?: number
  logoHeight?: number
  gap?: number
  hoverSpeed?: number
  fadeOut?: boolean
  scaleOnHover?: boolean
  labels?: "none" | "hover"
  intro?: boolean
  ariaLabel?: string
}>
export default LogoLoop
