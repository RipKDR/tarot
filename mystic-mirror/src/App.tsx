import { useMemo } from 'react'
import './App.css'
import { Navigation } from './components/layout/Navigation'
import { Home } from './pages/Home'
import { ReadingPage } from './pages/Reading'
import { JournalPage } from './pages/Journal'
import { HistoryPage } from './pages/History'
import { SettingsPage } from './pages/Settings'
import { useDatabase } from './hooks/useDatabase'
import { useUIStore } from './stores/uiStore'
import { ToastProvider } from './components/ui/Toast'

function App() {
  const { ready, error } = useDatabase()
  const { page, setPage } = useUIStore()

  const content = useMemo(() => {
    switch (page) {
      case 'home':
        return <Home />
      case 'reading':
        return <ReadingPage />
      case 'journal':
        return <JournalPage />
      case 'history':
        return <HistoryPage />
      case 'settings':
        return <SettingsPage />
      default:
        return <Home />
    }
  }, [page])

  return (
    <ToastProvider>
      <div className="app-shell">
        <Navigation current={page} onNavigate={setPage} />
        {!ready && !error && <div className="muted">Preparing local database...</div>}
        {error && <div style={{ color: '#e06262' }}>{error.message}</div>}
        {content}
      </div>
    </ToastProvider>
  )
}

export default App
