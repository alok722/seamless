export async function requestPersistentStorage(): Promise<boolean> {
  const storage = navigator.storage
  if (!storage?.persist) return false
  if (await storage.persisted?.()) return true
  return storage.persist()
}
