import type { ProjectDoc } from './types'

export function migrateDoc(raw: unknown): ProjectDoc {
  const doc = raw as { schemaVersion?: number; items?: Record<string, unknown>[] }
  if (doc.schemaVersion === 2) return raw as ProjectDoc
  if (doc.schemaVersion !== 1) throw new Error('Unsupported project version')
  return {
    ...(raw as object),
    schemaVersion: 2,
    items: (doc.items ?? []).map((it) => ({ ...it, opacity: 1, cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff' })),
  } as ProjectDoc
}
