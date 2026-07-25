import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Footer from './Layout/Footer.tsx'
import NavBar from './Layout/NavBar.tsx'
import PageHeader from './Layout/PageHeader.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    

    
    <App />

  </StrictMode>,
)
