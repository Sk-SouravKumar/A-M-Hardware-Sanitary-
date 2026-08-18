import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import HardwareShop from './HardwareShop'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HardwareShop />
  </StrictMode>
)


