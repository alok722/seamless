import { beforeEach, expect, test } from 'vitest'
import fontUrl from '../../../tests/fixtures/Pacifico Upload.woff2?url'
import { db } from '../../storage/db'
import { addUserFont, registerUserFonts } from '../userFonts'

const file = async (name: string) => new File([await (await fetch(fontUrl)).blob()], name)
const loaded = (family: string) => [...document.fonts].some((f) => f.family.replace(/"/g, '') === family && f.status === 'loaded')

beforeEach(async () => {
  await db.delete()
  await db.open()
})

test('an uploaded font is named after its file, de-duplicated and ready to use', async () => {
  const a = await addUserFont(await file('Holiday Script.woff2'))
  const b = await addUserFont(await file('Holiday Script.woff2'))
  const c = await addUserFont(await file('Inter.ttf'))
  expect([a.family, b.family, c.family]).toEqual(['Holiday Script', 'Holiday Script 2', 'Inter 2'])
  expect(loaded('Holiday Script')).toBe(true)
  expect(loaded('Holiday Script 2')).toBe(true)
})

test('rejects files that are not fonts or are too big', async () => {
  await expect(addUserFont(new File(['nope'], 'broken.ttf'))).rejects.toThrow('could not be read')
  await expect(addUserFont(await file('photo.png'))).rejects.toThrow('not a TTF, OTF, WOFF or WOFF2 file')
  await expect(addUserFont(new File([new Uint8Array(10 * 1024 * 1024 + 1)], 'huge.woff2'))).rejects.toThrow('larger than 10 MB')
  expect(await db.fonts.count()).toBe(0)
})

test('registerUserFonts adds stored fonts to the document once', async () => {
  await db.fonts.put({ id: 'f', family: 'Stored Face', fileName: 'stored.woff2', blob: await file('stored.woff2'), createdAt: 1 })
  await Promise.all([registerUserFonts(), registerUserFonts()])
  expect(loaded('Stored Face')).toBe(true)
  expect([...document.fonts].filter((f) => f.family.replace(/"/g, '') === 'Stored Face')).toHaveLength(1)
})

test('quotes and backslashes in a file name never reach the font family', async () => {
  const a = await addUserFont(await file('My "Hand\\\\Made".woff2'))
  expect(a.family).toBe('My HandMade')
})
