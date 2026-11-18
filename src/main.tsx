import { createRoot } from 'react-dom/client'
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

createRoot(document.getElementById("root")!).render(<App />);
