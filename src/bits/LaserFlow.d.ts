import type { ComponentType } from "react"

declare const LaserFlow: ComponentType<{
  className?: string
  color?: string
  intensity?: number
  beamPosition?: number
  beamWidth?: number
  flare?: number
  spread?: number
  spill?: number
  fog?: number
  dust?: number
  streaks?: number
  dots?: number
  pulse?: number
  speed?: number
  mouseInteraction?: boolean
  intro?: boolean
}>
export default LaserFlow
