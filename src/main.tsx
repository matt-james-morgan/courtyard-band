import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk'
import App from './App.tsx'
import './index.css'

// Grafana Frontend Observability: reports JS errors and page speed from real visitors.
// Live domain only, so local dev and Vercel previews don't add noise.
if (location.hostname.endsWith('courtyardtheband.ca')) {
  initializeFaro({
    url: 'https://faro-collector-prod-ca-east-0.grafana.net/collect/6657802a4e85400ba9f3c8623e762795',
    app: { name: 'courtyard-band', environment: 'production' },
    instrumentations: [...getWebInstrumentations()],
  })
}

// Built pages arrive with their HTML already in place, so React attaches to it. The dev server and
// the "not found" page start empty.
const root = document.getElementById('root')!
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
