import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { resolveSeoRoute } from './data/seoRoutes.js'

const rootEl = document.getElementById('root')
const route = resolveSeoRoute(window.location.pathname)
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (rootEl.hasChildNodes() && route.type !== 'not-found') {
  hydrateRoot(rootEl, app)
} else {
  createRoot(rootEl).render(app)
}
