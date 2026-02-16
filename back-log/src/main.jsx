import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Backlog from './backlog.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Backlog />
  </StrictMode>
)
