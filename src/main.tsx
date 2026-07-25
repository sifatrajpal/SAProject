import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Footer from './Shared/Layout/Footer.tsx'
import NavBar from './Shared/Layout/NavBar.tsx'
import PageHeader from './Shared/Layout/PageHeader.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    

    
    <App />

  </StrictMode>,
)
