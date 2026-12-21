import type { ComponentType } from "react"

declare const Lanyard: ComponentType<{
  frontImage?: string
  backImage?: string
  strapColor?: string
  cardColor?: string
  finish?: string
  metal?: string
  gravity?: number
  damping?: number
  elasticity?: number
  breeze?: number
  strapLength?: number
  intro?: boolean
  size?: number
}>
export default Lanyard
