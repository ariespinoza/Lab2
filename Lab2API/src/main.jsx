import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import { NasaGallery } from "./Components/NasaGallery.jsx"
import { CustomHook } from './Components/CustomHook.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
     {/* <CustomHook/> */}
     <NasaGallery/>
  </StrictMode>,
)
