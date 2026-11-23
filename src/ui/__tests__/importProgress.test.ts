import { expect, test } from 'vitest'
import { useImportProgress, withImportProgress } from '../importProgress'

test('overlapping imports keep progress until the last one finishes', async () => {
  let releaseA!: () => void
  let releaseB!: () => void
  let stepA!: (p: { done: number; total: number; name: string }) => void
  const a = withImportProgress(2, (onProgress) => {
    stepA = onProgress
    return new Promise<void>((r) => (releaseA = r))
  })
  const b = withImportProgress(5, (onProgress) => {
    onProgress({ done: 1, total: 5, name: 'b1.jpg' })
    return new Promise<void>((r) => (releaseB = r))
  })
  stepA({ done: 1, total: 2, name: 'a1.jpg' })
  expect(useImportProgress.getState()).toMatchObject({ active: true, done: 1, total: 5, name: 'b1.jpg' })
  releaseA()
  await a
  expect(useImportProgress.getState()).toMatchObject({ active: true, total: 5 })
  releaseB()
  await b
  expect(useImportProgress.getState().active).toBe(false)
})
