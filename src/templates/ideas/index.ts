import { HEROES } from './heroes'
import type { DesignedTemplate } from '../designed/dsl'

export interface Idea extends DesignedTemplate {
  occasion: string
  samples: string[]
}

export const IDEAS: Idea[] = [...HEROES]
