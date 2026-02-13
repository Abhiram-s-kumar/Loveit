import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ViewMessages from './ViewMessages.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ViewMessages />
  </StrictMode>,
)
