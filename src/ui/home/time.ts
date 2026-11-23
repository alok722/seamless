const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 86_400_000],
  ['month', 30 * 86_400_000],
  ['week', 7 * 86_400_000],
  ['day', 86_400_000],
  ['hour', 3_600_000],
  ['minute', 60_000],
]

export function editedAgo(ts: number, now = Date.now()): string {
  const diff = ts - now
  if (Math.abs(diff) < 60_000) return 'Edited just now'
  for (const [unit, ms] of UNITS)
    if (Math.abs(diff) >= ms) return `Edited ${rtf.format(Math.round(diff / ms), unit)}`
  return 'Edited just now'
}
