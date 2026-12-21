import type { ComponentType } from "react"

declare const LetterGlitch: ComponentType<{
  glitchColors?: string[]
  baseColor?: string
  fontSize?: number
  density?: number
  baseOpacity?: number
  glitchAmount?: number
  speed?: number
  flow?: number
  interactive?: boolean
  centerFade?: number
  edgeFade?: number
  clickEffect?: "none" | "tear"
  dpr?: number
  intro?: boolean
}>
export default LetterGlitch
