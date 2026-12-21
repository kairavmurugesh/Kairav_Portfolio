import type { ComponentType, ReactNode } from "react"

declare const ScrollExpand: ComponentType<{
  children?: ReactNode
  src: string
  alt?: string
  title?: string
  className?: string
  startWidth?: number
  startHeight?: number
  startRadius?: number
  endRadius?: number
  mediaZoom?: number
  scrollDistance?: number
  holdDistance?: number
  overlayScrim?: number
  useWindowScroll?: boolean
}>
export default ScrollExpand
