import type { PhotoRecord } from '../model/types'
import { db } from './db'

export async function addPhotos(records: PhotoRecord[]): Promise<void> {
  await db.photos.bulkPut(records)
}

export function getPhotos(projectId: string): Promise<PhotoRecord[]> {
  return db.photos.where('projectId').equals(projectId).sortBy('importedAt')
}

export function getPhoto(id: string): Promise<PhotoRecord | undefined> {
  return db.photos.get(id)
}

export async function deletePhoto(id: string): Promise<void> {
  await db.photos.delete(id)
}

export async function setPhotoHidden(id: string, hidden: boolean): Promise<void> {
  await db.photos.update(id, { hidden })
}
