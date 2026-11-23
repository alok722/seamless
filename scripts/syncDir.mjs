import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'

export function syncDir(outDir, files) {
  mkdirSync(outDir, { recursive: true })
  let copied = 0
  for (const [name, from] of files) {
    const to = join(outDir, name)
    if (existsSync(to) && readFileSync(to).equals(readFileSync(from))) continue
    copyFileSync(from, to)
    copied++
  }
  for (const name of readdirSync(outDir)) if (!files.has(name)) rmSync(join(outDir, name), { recursive: true })
  return copied
}
