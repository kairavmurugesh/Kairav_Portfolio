import type { ComponentType, ReactNode } from "react"

declare const ElectricBorder: ComponentType<{
  children?: ReactNode
  color?: string
  speed?: number
  chaos?: number
  spread?: number
  thickness?: number
  strands?: number
  glow?: number
  intensity?: number
  arcs?: number
  flicker?: number
  borderRadius?: number
  offset?: number
  active?: boolean
  intro?: boolean
  interactive?: boolean
  className?: string
}>
export default ElectricBorder
