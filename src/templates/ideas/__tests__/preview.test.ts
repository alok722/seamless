import { afterEach, expect, test, vi } from 'vitest'
import { loadSample } from '../preview'

afterEach(() => vi.unstubAllGlobals())

test('a failed sample fetch is retried next time', async () => {
  const fetch = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(new Response(new Blob(['x'])))
  vi.stubGlobal('fetch', fetch)
  vi.stubGlobal('createImageBitmap', async () => ({}) as ImageBitmap)
  await expect(loadSample('party/retry.jpg')).rejects.toThrow('offline')
  await expect(loadSample('party/retry.jpg')).resolves.toBeDefined()
  expect(fetch).toHaveBeenCalledTimes(2)
})
