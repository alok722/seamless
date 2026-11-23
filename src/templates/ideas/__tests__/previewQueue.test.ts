import { expect, test } from 'vitest'
import { previewQueue } from '../previewQueue'

function deferred() {
  let resolve!: (v: string) => void
  let reject!: (e: Error) => void
  const promise = new Promise<string>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

const tick = () => new Promise((r) => setTimeout(r, 0))

test('the same key renders once and shares the result', async () => {
  const run = previewQueue<string>(2)
  let calls = 0
  const job = async () => {
    calls++
    return 'url'
  }
  expect(await Promise.all([run('a', job), run('a', job)])).toEqual(['url', 'url'])
  expect(calls).toBe(1)
})

test('no more than the limit render at once', async () => {
  const run = previewQueue<string>(2)
  const jobs = [deferred(), deferred(), deferred()]
  const started: number[] = []
  jobs.forEach((d, i) => void run(`k${i}`, () => (started.push(i), d.promise)))
  await tick()
  expect(started).toEqual([0, 1])
  jobs[0].resolve('done')
  await tick()
  expect(started).toEqual([0, 1, 2])
})

test('a failed render is retried on the next request', async () => {
  const run = previewQueue<string>(1)
  const first = deferred()
  const failing = run('a', () => first.promise)
  first.reject(new Error('offline'))
  await expect(failing).rejects.toThrow('offline')
  await expect(run('a', async () => 'ok')).resolves.toBe('ok')
})
