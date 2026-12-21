import type { ComponentType, ReactNode } from "react"

declare const Carousel: ComponentType<{
  initialIndex?: number
  selectedIndex?: { index: number }
  items: ReactNode[]
  baseWidth?: number | string
  aspectRatio?: number
  radius?: number
  effect?: "slide" | "tilt"
  frame?: boolean
  arrows?: boolean
  indicator?: "dots" | "counter"
  onChange?: (index: number) => void
}>
export default Carousel
