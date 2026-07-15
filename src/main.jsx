import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'

import Header from './components/Header.jsx'
import App from './App.jsx'

// createRoot(document.getElementById('header-root')).render(
//   <StrictMode>
//     <BrowserRouter>
//       <Header />
//     </BrowserRouter>
//   </StrictMode>
// )

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)