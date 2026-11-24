import { unzipSync } from 'fflate'
import { readFileSync } from 'node:fs'
import { expect, type Page } from '@playwright/test'

export async function resetDb(page: Page) {
  await page.goto('/')
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const req = indexedDB.deleteDatabase('seamless')
        req.onsuccess = req.onerror = req.onblocked = () => resolve()
      }),
  )
  await page.reload()
}

export async function newProjectWith(page: Page, files: string[]) {
  await page.goto('/')
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('new-with-photos').click()
  await (await chooser).setFiles(files)
  await expect(page).toHaveURL(/\/p\//)
  await page.waitForFunction(() => (window as unknown as { __editor?: unknown }).__editor)
}

export interface EditorSnapshot {
  doc: {
    id: string
    name: string
    slides: number
    format: string
    items: { id: string; x: number; y: number; width: number; height: number; rotation: number; photoId: string | null }[]
  }
  selectedIds: string[]
  saveStatus: string
}

export async function state(page: Page): Promise<EditorSnapshot> {
  await page.waitForFunction(() => (window as unknown as { __editor?: unknown }).__editor)
  return page.evaluate(() => {
    const s = (window as unknown as { __editor: { getState(): EditorSnapshot } }).__editor.getState()
    return JSON.parse(JSON.stringify({ doc: s.doc, selectedIds: s.selectedIds, saveStatus: s.saveStatus }))
  })
}

async function stableViewport(page: Page) {
  const read = () =>
    page.evaluate(() => JSON.stringify((window as unknown as { __editorViewport?: unknown }).__editorViewport ?? null))
  let prev = ''
  for (let i = 0; i < 50; i++) {
    const cur = await read()
    if (cur !== 'null' && cur === prev) return JSON.parse(cur) as { x: number; y: number; scale: number }
    prev = cur
    await page.waitForTimeout(100)
  }
  throw new Error('viewport never settled')
}

export async function itemCenterOnScreen(page: Page, index: number) {
  const s = await state(page)
  const it = s.doc.items[index]
  const vp = await stableViewport(page)
  const box = (await page.getByTestId('stage').boundingBox())!
  return {
    x: box.x + vp.x + (it.x + it.width / 2) * vp.scale,
    y: box.y + vp.y + (it.y + it.height / 2) * vp.scale,
  }
}

export async function selectItem(page: Page, index: number) {
  const c = await itemCenterOnScreen(page, index)
  await page.mouse.click(c.x, c.y)
  await expect.poll(async () => (await state(page)).selectedIds.length).toBe(1)
  await page.waitForFunction(() => {
    const k = (window as unknown as { Konva: { stages: { find(s: string): { nodes(): unknown[] }[] }[] } }).Konva
    return k.stages.some((st) => st.find('Transformer').some((t) => t.nodes().length > 0))
  }, undefined, { polling: 100 })
}

export async function dragItem(page: Page, index: number, d: { dx: number; dy: number }) {
  const c = await itemCenterOnScreen(page, index)
  await page.mouse.move(c.x, c.y)
  await page.mouse.down()
  await page.mouse.move(c.x + d.dx / 2, c.y + d.dy / 2, { steps: 5 })
  await page.mouse.move(c.x + d.dx, c.y + d.dy, { steps: 5 })
  await page.mouse.up()
}

export async function stagePixel(page: Page, cx: number, cy: number) {
  return page.evaluate(
    ([x, y]) => {
      const w = window as unknown as {
        Konva: { stages: { toCanvas(o: { pixelRatio: number }): HTMLCanvasElement }[] }
        __editorViewport: { x: number; y: number; scale: number }
      }
      const vp = w.__editorViewport
      const c = w.Konva.stages[0].toCanvas({ pixelRatio: 1 })
      const d = c.getContext('2d')!.getImageData(Math.round(vp.x + x * vp.scale), Math.round(vp.y + y * vp.scale), 1, 1).data
      return [d[0], d[1], d[2]]
    },
    [cx, cy],
  )
}

export async function exportPng(page: Page): Promise<Record<string, Uint8Array>> {
  await page.getByTestId('export-open').click()
  await page.getByTestId('export-format').selectOption('png')
  const dl = page.waitForEvent('download')
  await page.getByTestId('export-go').click()
  return unzipSync(readFileSync((await (await dl).path())!))
}

export async function pngPixels(page: Page, png: Uint8Array, points: [number, number][]): Promise<number[][]> {
  return page.evaluate(
    async ([b, pts]) => {
      const bmp = await createImageBitmap(new Blob([new Uint8Array(b as number[])], { type: 'image/png' }))
      const c = document.createElement('canvas')
      c.width = bmp.width
      c.height = bmp.height
      const ctx = c.getContext('2d')!
      ctx.drawImage(bmp, 0, 0)
      return (pts as [number, number][]).map(([x, y]) => [...ctx.getImageData(Math.round(x), Math.round(y), 1, 1).data])
    },
    [[...png], points] as const,
  )
}

export async function itemCornerOnScreen(page: Page, index: number, corner: 'br' | 'tl') {
  const s = await state(page)
  const it = s.doc.items[index]
  const vp = await stableViewport(page)
  const box = (await page.getByTestId('stage').boundingBox())!
  const cx = corner === 'br' ? it.x + it.width : it.x
  const cy = corner === 'br' ? it.y + it.height : it.y
  return { x: box.x + vp.x + cx * vp.scale, y: box.y + vp.y + cy * vp.scale }
}

export async function classicTemplates(page: Page) {
  if (!(await page.getByTestId('templates-panel').isVisible())) await page.getByTestId('rail-templates').click()
  await page.getByTestId('tpl-tab-classic').click()
}
