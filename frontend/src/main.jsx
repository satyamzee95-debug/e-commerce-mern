import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext' // 1. Import karein
import { CartProvider } from './context/CartContext';
createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <AuthProvider> {/* 2. Wrap karein */}
      <CartProvider>
        <App />
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
)