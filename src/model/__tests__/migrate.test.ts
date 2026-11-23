import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../../storage/db'
import { readJournal } from '../../storage/journal'
import { getProject, listProjects } from '../../storage/projectsRepo'
import { migrateDoc } from '../migrate'
import { createProject } from '../project'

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

const V3_PHOTO = { mask: { kind: 'rect' }, frame: 'none', shadow: null, filter: 'none' }

const migrated = {
  ...v1Doc(),
  schemaVersion: 3,
  items: [{ ...v1Doc().items[0], opacity: 1, cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff', ...V3_PHOTO }],
}

function v2Doc() {
  const text = { id: 't1', kind: 'text', x: 0, y: 0, width: 100, height: 40, rotation: 0, opacity: 1, origin: 'user', text: 'Hi', style: {} }
  return { ...v1Doc(), schemaVersion: 2, items: [{ ...v1Doc().items[0], opacity: 0.5, cornerRadius: 12, borderWidth: 4, borderColor: '#000000' }, text] }
}

beforeEach(async () => {
  await db.projects.clear()
  localStorage.clear()
})

describe('migrateDoc', () => {
  it('migrates a v1 photo item with default style fields', () => {
    expect(migrateDoc(v1Doc())).toEqual(migrated)
  })

  it('migrates v2 photos to v3 defaults and leaves other items alone', () => {
    const v2 = v2Doc()
    const out = migrateDoc(v2)
    expect(out.schemaVersion).toBe(3)
    expect(out.items[0]).toEqual({ ...v2.items[0], ...V3_PHOTO })
    expect(out.items[1]).toEqual(v2.items[1])
  })

  it('returns v3 docs unchanged', () => {
    const d = createProject()
    expect(d.schemaVersion).toBe(3)
    expect(migrateDoc(d)).toBe(d)
  })

  it('leaves every old background kind untouched', () => {
    const backgrounds = [
      { kind: 'solid', color: '#123456' },
      { kind: 'linear', angle: 30, stops: [{ offset: 0, color: '#000000' }, { offset: 1, color: '#ffffff' }] },
      { kind: 'photo', photoId: 'ph1', blur: 40, dim: 0.2 },
      { kind: 'pattern', style: 'grain', colors: ['#eeeeee', '#dddddd'], seed: 7 },
    ]
    for (const background of backgrounds) {
      expect(migrateDoc({ ...v1Doc(), background }).background).toEqual(background)
      expect(migrateDoc({ ...v2Doc(), background }).background).toEqual(background)
      const v3 = { ...createProject(), background }
      expect(migrateDoc(v3).background).toBe(background)
    }
  })

  it('throws on schemaVersion 4', () => {
    expect(() => migrateDoc({ ...v1Doc(), schemaVersion: 4 })).toThrow('Unsupported project version')
  })

  it('getProject and listProjects return migrated docs', async () => {
    await db.projects.put(v1Doc() as never)
    expect(await getProject('p1')).toEqual(migrated)
    expect(await listProjects()).toEqual([migrated])
  })

  it('listProjects skips records it cannot read', async () => {
    await db.projects.put(v1Doc() as never)
    await db.projects.put({ ...v1Doc('p2'), schemaVersion: 4 } as never)
    expect(await listProjects()).toEqual([migrated])
  })

  it('readJournal migrates a v1 journal entry', () => {
    localStorage.setItem('seamless:journal:p1', JSON.stringify(v1Doc()))
    expect(readJournal('p1')).toEqual(migrated)
  })
})
