import Dexie, { type EntityTable } from 'dexie'
import type { Format, PhotoRecord, ProjectDoc } from '../model/types'
import type { TemplateLayout } from '../templates/types'

export interface ThumbRecord {
  projectId: string
  blob: Blob
}

export interface UserStickerRecord {
  id: string
  name: string
  blob: Blob
  width: number
  height: number
  createdAt: number
  deleted?: boolean
}

export interface UserBackgroundRecord {
  id: string
  name: string
  blob: Blob
  thumb?: Blob
  width: number
  height: number
  createdAt: number
  deleted?: boolean
}

export interface UserFontRecord {
  id: string
  family: string
  fileName: string
  blob: Blob
  createdAt: number
}

export interface UserTemplateRecord {
  id: string
  name: string
  slides: number
  format: Format
  layout: TemplateLayout
  createdAt: number
}

class SeamlessDB extends Dexie {
  projects!: EntityTable<ProjectDoc, 'id'>
  photos!: EntityTable<PhotoRecord, 'id'>
  thumbs!: EntityTable<ThumbRecord, 'projectId'>
  stickers!: EntityTable<UserStickerRecord, 'id'>
  fonts!: EntityTable<UserFontRecord, 'id'>
  userTemplates!: EntityTable<UserTemplateRecord, 'id'>
  backgrounds!: EntityTable<UserBackgroundRecord, 'id'>

  constructor() {
    super('seamless')
    this.version(1).stores({
      projects: 'id, modifiedAt',
      photos: 'id, projectId',
      thumbs: 'projectId',
    })
    this.version(2).stores({
      stickers: 'id, createdAt',
      fonts: 'id, family',
    })
    this.version(3).stores({
      userTemplates: 'id, createdAt',
    })
    this.version(4).stores({
      backgrounds: 'id, createdAt',
    })
  }
}

export const db = new SeamlessDB()
