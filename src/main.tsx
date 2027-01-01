import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/google-sans-flex'
import '@fontsource/fragment-mono'
import './index.css'
import App from './App.tsx'
import { trackCursor } from './cursor.ts'
import { markSafari } from './markSafari.ts'
import { trackInput } from './trackInput.ts'

markSafari()
trackInput()
trackCursor()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
