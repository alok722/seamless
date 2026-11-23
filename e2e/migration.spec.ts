import { expect, test } from '@playwright/test'
import { unzipSync } from 'fflate'
import { newProjectWith, resetDb, state } from './helpers'

test('opens an M1 project', async ({ page }) => {
  await resetDb(page)
  await newProjectWith(page, ['tests/fixtures/red.jpg'])
  const id = (await state(page)).doc.id
  await expect.poll(async () => (await state(page)).saveStatus).toBe('saved')
  await page.goto('/')
  await page.evaluate(
    (projectId) =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open('seamless')
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const tx = open.result.transaction('projects', 'readwrite')
          const store = tx.objectStore('projects')
          const get = store.get(projectId)
          get.onsuccess = () => {
            const doc = get.result
            doc.schemaVersion = 1
            doc.items = doc.items.map((it: Record<string, unknown>) => {
              const { opacity, cornerRadius, borderWidth, borderColor, ...rest } = it
              void [opacity, cornerRadius, borderWidth, borderColor]
              return rest
            })
            store.put(doc)
          }
          tx.oncomplete = () => {
            open.result.close()
            localStorage.removeItem(`seamless:journal:${projectId}`)
            resolve()
          }
        }
      }),
    id,
  )
  await page.goto(`/p/${id}`)
  const s = await state(page)
  expect(s.doc.items).toHaveLength(1)
  expect((s.doc as unknown as { schemaVersion: number }).schemaVersion).toBe(2)
  await page.getByTestId('export-open').click()
  const download = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  const file = await (await download).path()
  const fs = await import('node:fs')
  const zip = unzipSync(new Uint8Array(fs.readFileSync(file)))
  expect(Object.keys(zip)).toEqual(['01.jpg'])
})
