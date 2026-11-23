import { migrateDoc } from '../model/migrate'
import type { ProjectDoc } from '../model/types'

const key = (id: string) => `seamless:journal:${id}`

export function writeJournal(doc: ProjectDoc): void {
  try {
    localStorage.setItem(key(doc.id), JSON.stringify(doc))
  } catch {
    return
  }
}

export function readJournal(id: string): ProjectDoc | undefined {
  try {
    const raw = localStorage.getItem(key(id))
    return raw ? migrateDoc(JSON.parse(raw)) : undefined
  } catch {
    return undefined
  }
}

export function clearJournal(id: string, savedModifiedAt: number): void {
  const j = readJournal(id)
  if (j && j.modifiedAt <= savedModifiedAt) localStorage.removeItem(key(id))
}

export function newerOf(stored: ProjectDoc, journaled: ProjectDoc | undefined): ProjectDoc {
  return journaled && journaled.id === stored.id && journaled.modifiedAt > stored.modifiedAt ? journaled : stored
}
