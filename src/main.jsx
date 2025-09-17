import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router/index.jsx'
import { LanguageProvider } from './contexts/LanguageContext.jsx'
import AuthProvider from './contexts/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <LanguageProvider>
          <AuthProvider>
    <RouterProvider router={router}/>
    </AuthProvider>
            </LanguageProvider>

  </StrictMode>,
)
