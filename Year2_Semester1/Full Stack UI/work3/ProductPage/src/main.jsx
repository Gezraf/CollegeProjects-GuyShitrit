import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router'
import './index.css'
import App from './App.jsx'
import AllProviders from './Providers/index.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <AllProviders>
          <App />
        </AllProviders>
    </BrowserRouter>
  </StrictMode>,
)
