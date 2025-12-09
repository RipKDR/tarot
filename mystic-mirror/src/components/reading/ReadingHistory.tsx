import { useEffect, useState } from 'react'
import { db } from '../../services/database'
import type { SavedReading } from '../../types'
import { TAROT_CARDS } from '../../data/tarotCards'
import { Button } from '../ui/Button'
import { useUIStore } from '../../stores/uiStore'

export function ReadingHistory() {
  const [items, setItems] = useState<SavedReading[]>([])
  const { setPage } = useUIStore()

  useEffect(() => {
    const load = async () => {
      const readings = await db.readings.orderBy('createdAt').reverse().limit(5).toArray()
      setItems(readings)
    }
    void load()
  }, [])

  if (!items.length) {
    return (
      <div className="panel section">
        <div className="muted">No readings saved yet.</div>
      </div>
    )
  }

  return (
    <div className="panel section">
      <div className="muted">Recent readings</div>
      <div className="grid">
        {items.map((reading) => (
          <div key={reading.id} className="panel card">
            <div style={{ fontWeight: 700 }}>{reading.spreadType}</div>
            <div className="muted">{new Date(reading.createdAt).toLocaleDateString()}</div>
            <div className="muted">{reading.question ?? 'No question'}</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Cards:{' '}
              {reading.cards
                .map((c) => TAROT_CARDS.find((card) => card.id === c.cardId)?.name ?? c.cardId)
                .join(', ')}
            </div>
            {reading.userNote && (
              <div className="surface-subtle" style={{ marginTop: 8 }}>
                Reflection: {reading.userNote}
              </div>
            )}
            <div style={{ marginTop: 10 }}>
              <Button variant="ghost" onClick={() => setPage('journal')}>
                Journal about this
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

