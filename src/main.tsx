import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// When a new build takes over, reload once so the page is never stale.
if ('serviceWorker' in navigator) {
  let reloading = false
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) return
    reloading = true
    window.location.reload()
  })
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
