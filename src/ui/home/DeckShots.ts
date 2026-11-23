import { useEffect, useState } from 'react'
import { ideaOptions } from '../../templates/catalog'
import { IDEAS } from '../../templates/ideas'
import { ideaPreviewUrl } from '../../templates/ideas/preview'

export interface DeckShot {
  url: string
  slides: number
  name: string
}

export type DeckShots = Record<string, DeckShot>

export const FAN_IDS = ['tidepool-pop', 'afterglow-blocks', 'big-number-energy']
export const PHONE_ID = 'food-brunch-club'
const PREVIEW_IDS = [...FAN_IDS, PHONE_ID]

export function useDeckShots(armed: boolean): DeckShots {
  const [shots, setShots] = useState<DeckShots>({})
  useEffect(() => {
    if (!armed) return
    let live = true
    const options = ideaOptions(
      PREVIEW_IDS.flatMap((id) => IDEAS.filter((d) => d.id === id)),
      'portrait',
    )
    for (const o of options)
      ideaPreviewUrl(o, 'portrait').then(
        (url) => live && setShots((s) => ({ ...s, [o.id.slice('idea:'.length)]: { url, slides: o.slides ?? 1, name: o.name } })),
        () => undefined,
      )
    return () => {
      live = false
    }
  }, [armed])
  return shots
}
