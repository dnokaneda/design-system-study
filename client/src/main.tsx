import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from 'design-system-study'
import 'design-system-study/styles.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="dark">
    <StrictMode>
      <App />
    </StrictMode>
  </ThemeProvider>,
)
