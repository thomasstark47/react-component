import { StrictMode } from 'react'
import './index.css'
import App from './App.js'

import {createRoot} from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
        <App />
  </StrictMode>,
)
