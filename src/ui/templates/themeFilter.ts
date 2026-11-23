import type { TemplateOption } from '../../templates/types'

export type Look = 'all' | 'plain' | string

export function matchesLook(o: TemplateOption, look: Look): boolean {
  return look === 'all' || (look === 'plain' ? !o.theme : o.theme === look)
}
