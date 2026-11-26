import { expect, test } from '@playwright/test'
import { newProjectWith, resetDb, state } from './helpers'

test.beforeEach(async ({ page }) => {
  await resetDb(page)
  await page.evaluate(() => localStorage.removeItem('seamless:new-format'))
})

test('home shows the new carousel drop zone', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'New carousel' })).toBeVisible()
  await expect(page.getByTestId('new-with-photos')).toBeVisible()
  await expect(page.getByTestId('new-from-template')).toBeVisible()
  await expect(page.getByTestId('new-blank')).toBeVisible()
  await expect(page.getByTestId('project-card')).toHaveCount(0)
})

test('home shows import progress while importing', async ({ page }) => {
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('new-with-photos').click()
  await (await chooser).setFiles(['tests/fixtures/big.jpg', 'tests/fixtures/big.jpg', 'tests/fixtures/red.jpg'])
  await expect(page.getByTestId('import-progress')).toContainText('of 3')
  await expect(page).toHaveURL(/\/p\//)
})

test("format picker sets the new project's format", async ({ page }) => {
  await page.getByTestId('format-square').click()
  await expect(page.getByTestId('format-square')).toHaveAttribute('aria-checked', 'true')
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  expect((await state(page)).doc.format).toBe('square')
  await page.goto('/')
  await expect(page.getByTestId('format-square')).toHaveAttribute('aria-checked', 'true')
})

test('project filter narrows the list', async ({ page }) => {
  for (const name of ['Goa', 'Party']) {
    await page.getByTestId('new-blank').click()
    await expect(page).toHaveURL(/\/p\//)
    await page.goto('/')
    await page.getByTestId('card-rename').first().click()
    await page.keyboard.press('ControlOrMeta+a')
    await page.keyboard.type(name)
    await page.keyboard.press('Enter')
    await expect(page.getByText(name, { exact: true })).toBeVisible()
  }
  await expect(page.getByTestId('project-card')).toHaveCount(2)
  await page.getByTestId('project-filter').fill('go')
  await expect(page.getByTestId('project-card')).toHaveCount(1)
  await expect(page.getByTestId('project-card')).toContainText('Goa')
  await page.getByTestId('project-filter').fill('zzz')
  await expect(page.getByText('No projects match')).toBeVisible()
})

test('theme toggle persists across reload', async ({ page }) => {
  const toggle = page.getByTestId('theme-toggle')
  for (let i = 0; i < 3; i++) {
    if ((await page.locator('html').getAttribute('data-theme')) === 'dark') break
    await toggle.click()
  }
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('start with photos creates project with strip layout and opens editor', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/red.jpg', 'tests/fixtures/gradient.jpg', 'tests/fixtures/split.png'])
  await page.goto('/')
  await expect(page.getByTestId('project-card')).toHaveCount(1)
})

test('rename, duplicate, delete', async ({ page }) => {
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.goto('/')
  await page.getByTestId('card-rename').click()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.type('Goa')
  await page.keyboard.press('Enter')
  await expect(page.getByText('Goa', { exact: true })).toBeVisible()
  await page.getByTestId('card-duplicate').first().click()
  await expect(page.getByText('Goa copy')).toBeVisible()
  page.on('dialog', (d) => {
    throw new Error(`native ${d.type()} dialog shown`)
  })
  await page.getByTestId('card-delete').first().click()
  const dialog = page.getByRole('alertdialog')
  await expect(dialog).toContainText('Goa copy')
  await dialog.getByRole('button', { name: 'Cancel' }).click()
  await expect(dialog).toBeHidden()
  await expect(page.getByTestId('project-card')).toHaveCount(2)
  await page.getByTestId('card-delete').first().click()
  await page.getByTestId('confirm-delete').click()
  await expect(page.getByTestId('project-card')).toHaveCount(1)
})

test('corrupt file shows notice but project still created', async ({ page }) => {
  await newProjectWith(page, ['tests/fixtures/corrupt.jpg', 'tests/fixtures/red.jpg'])
  await expect(page.getByText('corrupt.jpg')).toBeVisible()
})

test('dropping photos on home starts a project', async ({ page }) => {
  const bytes = await page.evaluate(async () => [...new Uint8Array(await (await fetch('/tests/fixtures/red.jpg')).arrayBuffer())])
  const dt = await page.evaluateHandle((b) => {
    const d = new DataTransfer()
    d.items.add(new File([new Uint8Array(b)], 'red.jpg', { type: 'image/jpeg' }))
    return d
  }, bytes)
  await page.dispatchEvent('[data-testid="home"]', 'drop', { dataTransfer: dt })
  await expect(page).toHaveURL(/\/p\//)
})

test('escape cancels rename', async ({ page }) => {
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.goto('/')
  await page.getByTestId('card-rename').click()
  await page.keyboard.type('Nope')
  await page.keyboard.press('Escape')
  await expect(page.getByText('Untitled', { exact: true })).toBeVisible()
  await page.reload()
  await expect(page.getByText('Untitled', { exact: true })).toBeVisible()
})

test('window title follows the screen', async ({ page }) => {
  await expect(page).toHaveTitle('Seamless — Free Instagram Panorama Carousel Maker')
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveTitle('Untitled · Seamless')
  await page.goto('/templates')
  await expect(page).toHaveTitle('Templates · Seamless')
})

test('format picker is one tab stop and moves with arrow keys', async ({ page }) => {
  await page.getByTestId('format-portrait').focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByTestId('format-square')).toHaveAttribute('aria-checked', 'true')
  await expect(page.getByTestId('format-square')).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByTestId('format-landscape')).toHaveAttribute('aria-checked', 'true')
  await expect(page.getByTestId('format-portrait')).toHaveAttribute('tabindex', '-1')
  await expect(page.getByTestId('format-landscape')).toHaveAttribute('tabindex', '0')
})

test('dragging something that is not a file does not arm the drop zone', async ({ page }) => {
  const dt = await page.evaluateHandle(() => {
    const d = new DataTransfer()
    d.setData('text/plain', 'hello')
    return d
  })
  await page.dispatchEvent('[data-testid="home"]', 'dragenter', { dataTransfer: dt })
  await expect(page.getByTestId('dropzone')).not.toHaveClass(/dropzone--over/)
})

test('home explains the product with a live showcase, features and steps', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.getByTestId('showcase').scrollIntoViewIfNeeded()
  await expect(page.getByTestId('showcase')).toHaveAttribute('data-ready', 'true')
  const canvas = page.getByTestId('showcase').locator('canvas')
  const colors = await canvas.evaluate((c: HTMLCanvasElement) => {
    const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
    const seen = new Set<number>()
    for (let i = 0; i < d.length; i += 64) seen.add((d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4))
    return seen.size
  })
  expect(colors).toBeGreaterThan(80)
  await expect(page.locator('[data-testid^="feature-"]')).toHaveCount(6)
  await expect(page.locator('[data-testid^="step-"]')).toHaveCount(3)
  await expect(page.getByTestId('new-with-photos')).toBeVisible()
})

test('recent projects stay above the product sections', async ({ page }) => {
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.goto('/')
  const recent = (await page.locator('.recent').boundingBox())!
  const features = (await page.getByTestId('features').boundingBox())!
  expect(recent.y).toBeLessThan(features.y)
})

test('credits list the bundled third-party assets', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('home-credits').click()
  const dialog = page.getByRole('dialog', { name: 'Credits' })
  for (const name of ['Twemoji', 'Fluent Emoji', 'Phosphor', 'Inter']) await expect(dialog).toContainText(name)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

for (const scheme of ['light', 'dark'] as const)
  test(`the delete confirm button stays readable on hover in ${scheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme })
    await page.getByTestId('new-blank').click()
    await expect(page).toHaveURL(/\/p\//)
    await page.goto('/')
    await page.getByTestId('card-delete').first().click()
    const button = page.getByTestId('confirm-delete')
    const contrast = () =>
      button.evaluate((el) => {
        const rgb = (c: string) => c.match(/[\d.]+/g)!.slice(0, 3).map(Number)
        const lum = (c: string) => {
          const [r, g, b] = rgb(c).map((v) => {
            const s = v / 255
            return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
          })
          return 0.2126 * r + 0.7152 * g + 0.0722 * b
        }
        const st = getComputedStyle(el)
        const [a, b] = [lum(st.color), lum(st.backgroundColor)].sort((x, y) => y - x)
        return (a + 0.05) / (b + 0.05)
      })
    expect(await contrast()).toBeGreaterThanOrEqual(4.5)
    await button.hover()
    await expect.poll(contrast).toBeGreaterThanOrEqual(4.5)
  })

test('backup and import explain themselves on hover', async ({ page }) => {
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.goto('/')
  const tip = (testId: string) =>
    page.getByTestId(testId).evaluate((el) => {
      const after = getComputedStyle(el, '::after')
      return { text: after.content, shown: Number(after.opacity) > 0.9 }
    })
  for (const [testId, words] of [
    ['card-backup', 'Download'],
    ['import-backup', 'Open'],
  ] as const) {
    expect((await tip(testId)).shown).toBe(false)
    await page.getByTestId(testId).hover()
    await expect.poll(async () => (await tip(testId)).shown).toBe(true)
    expect((await tip(testId)).text).toContain(words)
    expect((await tip(testId)).text).toContain('.seamless')
  }
  const clipped = await page.getByTestId('card-backup').evaluate((el) => {
    for (let e = el.parentElement; e; e = e.parentElement) if (['hidden', 'clip'].includes(getComputedStyle(e).overflowX)) return e.className
    return null
  })
  expect(clipped).toBeNull()
})

const inViewport = async (page: import('@playwright/test').Page, testId: string) => {
  const box = (await page.getByTestId(testId).boundingBox())!
  const vp = page.viewportSize()!
  return box.y >= 0 && box.y + box.height <= vp.height && box.x >= 0 && box.x + box.width <= vp.width
}

test('credits dialog opens inside the viewport from the footer', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('home-credits').scrollIntoViewIfNeeded()
  await page.getByTestId('home-credits').click()
  await expect(page.getByTestId('credits-close')).toBeVisible()
  expect(await inViewport(page, 'credits-close')).toBe(true)
})

test('delete confirm opens inside the viewport', async ({ page }) => {
  await page.getByTestId('new-blank').click()
  await expect(page).toHaveURL(/\/p\//)
  await page.goto('/')
  await page.getByTestId('card-delete').first().click()
  await expect(page.getByTestId('confirm-delete')).toBeVisible()
  expect(await inViewport(page, 'confirm-delete')).toBe(true)
})

test('the closing band opens the photo picker', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('cta-photos').scrollIntoViewIfNeeded()
  const chooser = page.waitForEvent('filechooser')
  await page.getByTestId('cta-photos').click()
  await (await chooser).setFiles(['tests/fixtures/red.jpg'])
  await expect(page).toHaveURL(/\/p\//)
})

test('start creating from the templates page lands on the photo button', async ({ page }) => {
  await page.goto('/templates')
  await page.getByTestId('start-creating').click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByTestId('new-with-photos')).toBeFocused()
})
