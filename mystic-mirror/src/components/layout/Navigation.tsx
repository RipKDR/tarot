import type { Page } from '../../stores/uiStore'
import { Button } from '../ui/Button'

interface NavigationProps {
  current: Page
  onNavigate: (page: Page) => void
}

const NAV: { key: Page; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'reading', label: 'Reading' },
  { key: 'journal', label: 'Journal' },
  { key: 'history', label: 'History' },
  { key: 'settings', label: 'Settings' },
]

export function Navigation({ current, onNavigate }: NavigationProps) {
  return (
    <header style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, letterSpacing: '0.04em' }}>
          Mystic Mirror
        </div>
        <div className="muted" style={{ marginTop: 4 }}>
          Personalized tarot · Private · Local-first
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        {NAV.map((item) => (
          <Button
            key={item.key}
            variant={item.key === current ? 'primary' : 'ghost'}
            onClick={() => onNavigate(item.key)}
          >
            {item.label}
          </Button>
        ))}
      </div>
    </header>
  )
}

