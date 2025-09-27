import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SDKProvider } from "@patch-pilot/react-pagent"


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SDKProvider 
      apiKey="pp_2064ef05243780904ac42f4c3576748553639398ac509640e5a761642ddc7105"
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
