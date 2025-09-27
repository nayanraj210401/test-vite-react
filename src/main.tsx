import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SDKProvider } from "@patch-pilot/react-pagent"


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SDKProvider 
      apiKey="pp_1265d8e05d574ec3493a8d92265c48b202c8fe75ad007aee3e9f6946d565b2af"
      config={{
        debug: true,
        apiUrl: "http://localhost:3001",
        environment: "production"
      }}
    >
      <App />
    </SDKProvider>
  </StrictMode>,
)
