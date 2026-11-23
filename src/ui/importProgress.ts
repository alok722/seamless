import { create } from 'zustand'
import type { ImportProgress } from '../import/importPhotos'

interface ImportProgressState {
  active: boolean
  done: number
  total: number
  name: string
  thumbs: Blob[]
  run: number
  start(total: number): number
  step(run: number, p: ImportProgress): void
  finish(run: number): void
}

const IDLE = { active: false, done: 0, total: 0, name: '', thumbs: [] as Blob[] }

export const useImportProgress = create<ImportProgressState>()((set, get) => ({
  ...IDLE,
  run: 0,
  start: (total) => {
    const run = get().run + 1
    set({ active: true, done: 0, total, name: '', thumbs: [], run })
    return run
  },
  step: (run, p) => {
    if (run !== get().run) return
    set((s) => ({ done: p.done, total: p.total, name: p.name, thumbs: p.photo ? [...s.thumbs, p.photo.thumb] : s.thumbs }))
  },
  finish: (run) => {
    if (run === get().run) set(IDLE)
  },
}))

export async function withImportProgress<T>(total: number, work: (onProgress: (p: ImportProgress) => void) => Promise<T>): Promise<T> {
  const run = useImportProgress.getState().start(total)
  try {
    return await work((p) => useImportProgress.getState().step(run, p))
  } finally {
    useImportProgress.getState().finish(run)
  }
}
