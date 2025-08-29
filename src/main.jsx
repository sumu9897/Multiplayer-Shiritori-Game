import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import ShiritoriGame from './ShiritoriGame.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShiritoriGame />
  </StrictMode>,
)
