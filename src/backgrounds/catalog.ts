import data from './library.json'

export interface LibraryBackground {
  id: string
  name: string
  group: 'skies' | 'textures'
  fit: 'cover' | 'tile'
  width: number
  height: number
  source: string
}

export const LIBRARY = data as LibraryBackground[]

export const libraryUrl = (id: string) => `/backgrounds/library/${id}.jpg`

export const libraryThumbUrl = (id: string) => `/backgrounds/library/thumbs/${id}.jpg`
