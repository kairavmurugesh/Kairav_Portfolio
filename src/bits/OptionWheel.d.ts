import type { ComponentType } from "react"

declare const OptionWheel: ComponentType<{
  className?: string
  items: string[]
  defaultSelected?: number
  onChange?: (index: number) => void
  fontSize?: number
  inset?: number
  curve?: number
  tilt?: number
  blur?: number
  textColor?: string
  activeColor?: string
}>
export default OptionWheel
