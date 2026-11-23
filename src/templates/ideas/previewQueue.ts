export function previewQueue<T>(limit: number) {
  const cache = new Map<string, Promise<T>>()
  const waiting: (() => void)[] = []
  let active = 0
  const next = () => {
    while (active < limit && waiting.length) waiting.shift()!()
  }
  return (key: string, job: () => Promise<T>): Promise<T> => {
    const hit = cache.get(key)
    if (hit) return hit
    const p = new Promise<T>((resolve, reject) => {
      waiting.push(() => {
        active++
        job()
          .then(resolve, reject)
          .finally(() => {
            active--
            next()
          })
      })
      next()
    })
    cache.set(key, p)
    p.catch(() => cache.delete(key))
    return p
  }
}
