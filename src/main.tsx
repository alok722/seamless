import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import './text/fonts'
import './styles.css'
import App from './App.tsx'
import { warmStickerCache } from './offline/warmCache'
import { requestPersistentStorage } from './storage/persist'
import { registerUserFonts } from './text/userFonts'
import { applyTheme, readTheme } from './theme'
import { usePersistence } from './ui/persistence'

applyTheme(readTheme())

void requestPersistentStorage().then((granted) => usePersistence.getState().set(granted))
void registerUserFonts().catch(() => undefined)
if (import.meta.env.PROD) warmStickerCache()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
