import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { syncDir } from '../../../scripts/syncDir.mjs'

test('copies changed files by content and prunes stale ones', () => {
  const src = mkdtempSync(join(tmpdir(), 'sync-src-'))
  const out = mkdtempSync(join(tmpdir(), 'sync-out-'))
  writeFileSync(join(src, 'a.svg'), 'new-a')
  writeFileSync(join(out, 'a.svg'), 'old-a')
  writeFileSync(join(out, 'stale.svg'), 'x')
  const copied = syncDir(out, new Map([['a.svg', join(src, 'a.svg')]]))
  expect(copied).toBe(1)
  expect(readFileSync(join(out, 'a.svg'), 'utf8')).toBe('new-a')
  expect(readdirSync(out)).toEqual(['a.svg'])
  expect(syncDir(out, new Map([['a.svg', join(src, 'a.svg')]]))).toBe(0)
})
