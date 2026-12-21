import type { ComponentType } from "react"

declare const Folder: ComponentType<{
  label: string
  color?: string
  paperColor?: string
  variant?: "solid" | "glass"
  size?: number
  layout?: "stack" | "row" | "spread"
  items: { title: string
  description: string }[]
}>
export default Folder
