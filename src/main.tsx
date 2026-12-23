import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/domine/latin-400.css'
import '@fontsource/domine/latin-700.css'
import '@fontsource-variable/nunito-sans/wght.css'
import './styles/index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
