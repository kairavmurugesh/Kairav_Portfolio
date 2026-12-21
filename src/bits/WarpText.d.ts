import type { ComponentType } from "react"

declare const WarpText: ComponentType<{
  className?: string
  text: string
  color?: string
  fontFamily?: string
  fontSize?: string | number
  fontWeight?: number
  lineHeight?: number
  letterSpacing?: string
  warpStrength?: number
  speed?: number
  refraction?: number
  chromatic?: number
  pointerInfluence?: number
  idleDrift?: number
  intro?: boolean
}>
export default WarpText
