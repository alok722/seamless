import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { CREDITS } from '../credits'

test('in-app credits cover every source listed in CREDITS.md', () => {
  const urls = [...readFileSync(join(process.cwd(), 'CREDITS.md'), 'utf8').matchAll(/\| (https?:\/\/\S+) \|/g)].map((m) => m[1])
  expect(urls.filter((u) => !CREDITS.some((c) => c.url === u))).toEqual([])
})
