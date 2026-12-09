import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { ALL_PRERENDER_ROUTES, resolveSeoRoute } from './data/seoRoutes.js'

export function render(url) {
  const route = resolveSeoRoute(url)
  const html = renderToString(
    <StrictMode>
      <App initialPath={route.path} />
    </StrictMode>
  )
  return { html, route }
}

export { ALL_PRERENDER_ROUTES }
