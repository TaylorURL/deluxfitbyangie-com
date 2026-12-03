import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import './styles/index.css'
import App from './App'
import { LanguageProvider } from '@/context/language/LanguageContext'
import { AuthProvider } from './context/auth/AuthContext'
import AppErrorBoundary from '@/components/layout/AppErrorBoundary'
import ClickSparkLayer from '@/components/effects/ClickSparkLayer'

/*
 * The error boundary sits above the language provider, because loading
 * language content can throw, and a boundary below it couldn't render.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <MotionConfig reducedMotion="user">
            <ClickSparkLayer>
              <App />
            </ClickSparkLayer>
          </MotionConfig>
        </AuthProvider>
      </LanguageProvider>
    </AppErrorBoundary>
  </StrictMode>
)
