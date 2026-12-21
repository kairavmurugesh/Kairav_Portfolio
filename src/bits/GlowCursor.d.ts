import type { ComponentType, ReactNode } from "react"

declare const GlowCursor: ComponentType<{
  children?: ReactNode
  theme?: "dark" | "light"
  blendMode?: string
  trailWidth?: number
  linger?: number
  hotspot?: number
  followSpeed?: number
  maxDevicePixelRatio?: number
  intensity?: number
  glow?: number
  quality?: "low" | "medium" | "high"
  clickBurst?: boolean
  color?: string
  secondaryColor?: string
}>
export default GlowCursor
