import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../storage/db'
import { readJournal } from '../storage/journal'
import { getProject, listProjects } from '../storage/projectsRepo'
import { migrateDoc } from './migrate'
import { createProject } from './project'

function v1Doc(id = 'p1') {
  return {
    id,
    schemaVersion: 1,
    name: 'Old',
    format: 'portrait',
    slides: 2,
    background: { kind: 'solid', color: '#ffffff' },
    items: [
      {
        id: 'i1',
        kind: 'photo',
        x: 10,
        y: 20,
        width: 300,
        height: 400,
        rotation: 5,
        photoId: 'ph1',
        crop: { focusX: 0.4, focusY: 0.6, zoom: 1.5 },
        origin: 'user',
      },
    ],
    templateRef: null,
    createdAt: 1,
    modifiedAt: 2,
  }
}

const migrated = {
  ...v1Doc(),
  schemaVersion: 2,
  items: [{ ...v1Doc().items[0], opacity: 1, cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff' }],
}

beforeEach(async () => {
  await db.projects.clear()
  localStorage.clear()
})

describe('migrateDoc', () => {
  it('migrates a v1 photo item with default style fields', () => {
    expect(migrateDoc(v1Doc())).toEqual(migrated)
  })

  it('returns v2 docs unchanged', () => {
    const d = createProject()
    expect(migrateDoc(d)).toBe(d)
  })

  it('throws on schemaVersion 3', () => {
    expect(() => migrateDoc({ ...v1Doc(), schemaVersion: 3 })).toThrow('Unsupported project version')
  })

  it('getProject and listProjects return migrated docs', async () => {
    await db.projects.put(v1Doc() as never)
    expect(await getProject('p1')).toEqual(migrated)
    expect(await listProjects()).toEqual([migrated])
  })

  it('listProjects skips records it cannot read', async () => {
    await db.projects.put(v1Doc() as never)
    await db.projects.put({ ...v1Doc('p2'), schemaVersion: 3 } as never)
    expect(await listProjects()).toEqual([migrated])
  })

  it('readJournal migrates a v1 journal entry', () => {
    localStorage.setItem('seamless:journal:p1', JSON.stringify(v1Doc()))
    expect(readJournal('p1')).toEqual(migrated)
  })
})
