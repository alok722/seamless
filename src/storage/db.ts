import Dexie, { type EntityTable } from 'dexie'
import type { PhotoRecord, ProjectDoc } from '../model/types'

export interface ThumbRecord {
  projectId: string
  blob: Blob
}

class SeamlessDB extends Dexie {
  projects!: EntityTable<ProjectDoc, 'id'>
  photos!: EntityTable<PhotoRecord, 'id'>
  thumbs!: EntityTable<ThumbRecord, 'projectId'>

  constructor() {
    super('seamless')
    this.version(1).stores({
      projects: 'id, modifiedAt',
      photos: 'id, projectId',
      thumbs: 'projectId',
    })
  }
}

export const db = new SeamlessDB()
