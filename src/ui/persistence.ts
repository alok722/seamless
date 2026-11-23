import { create } from 'zustand'

export const usePersistence = create<{ persisted: boolean | null; set(v: boolean): void }>()((set) => ({
  persisted: null,
  set: (persisted) => set({ persisted }),
}))
