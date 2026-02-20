import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { NasaGallery } from "./Hooks/NasaGallery.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NasaGallery></NasaGallery>
  </StrictMode>,
)
