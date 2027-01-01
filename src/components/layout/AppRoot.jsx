import { MotionConfig } from 'framer-motion'
import App from '@/App'
import { LanguageProvider } from '@/context/language/LanguageContext'
import { AuthProvider } from '@/context/auth/AuthContext'
import ClickSparkLayer from '@/components/effects/ClickSparkLayer'

// The browser and the build both render this, so a page's file holds exactly what the app draws.
export default function AppRoot() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MotionConfig reducedMotion="user">
          <ClickSparkLayer>
            <App />
          </ClickSparkLayer>
        </MotionConfig>
      </AuthProvider>
    </LanguageProvider>
  )
}
