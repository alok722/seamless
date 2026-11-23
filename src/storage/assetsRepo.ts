import { db, type UserFontRecord, type UserStickerRecord } from './db'

export async function addSticker(rec: UserStickerRecord): Promise<void> {
  await db.stickers.put(rec)
}

export async function listStickers(): Promise<UserStickerRecord[]> {
  return (await db.stickers.orderBy('createdAt').toArray()).filter((s) => !s.deleted)
}

export function getSticker(id: string): Promise<UserStickerRecord | undefined> {
  return db.stickers.get(id)
}

export async function deleteSticker(id: string): Promise<void> {
  await db.stickers.update(id, { deleted: true })
}

export async function addFont(rec: UserFontRecord): Promise<void> {
  await db.fonts.put(rec)
}

export function listFonts(): Promise<UserFontRecord[]> {
  return db.fonts.toCollection().sortBy('createdAt')
}
