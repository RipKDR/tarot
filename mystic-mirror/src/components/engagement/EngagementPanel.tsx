import { useEffect, useState } from 'react'
import type { JournalEntry, SavedReading } from '../../types'
import { useUserStore } from '../../stores/userStore'
import { useUIStore } from '../../stores/uiStore'
import { db } from '../../services/database'
import { Button } from '../ui/Button'

export function EngagementPanel() {
  const { profile } = useUserStore()
  const { setPage } = useUIStore()
  const [lastReading, setLastReading] = useState<SavedReading | null>(null)
  const [lastJournal, setLastJournal] = useState<JournalEntry | null>(null)

  useEffect(() => {
    const load = async () => {
      const [reading] = await db.readings.orderBy('createdAt').reverse().limit(1).toArray()
      const [journal] = await db.journalEntries.orderBy('createdAt').reverse().limit(1).toArray()
      setLastReading(reading ?? null)
      setLastJournal(journal ?? null)
    }
    void load()
  }, [])

  const streak = profile?.currentStreak ?? 0
  const longest = profile?.longestStreak ?? 0

  return (
    <div className="panel section">
      <div className="section-heading">
        <div>
          <div className="muted">Engagement</div>
          <h3 style={{ margin: 0 }}>Keep your mirror warm</h3>
        </div>
        <Button onClick={() => setPage('reading')}>Start a reading</Button>
      </div>

      <div className="two-col" style={{ marginTop: 12 }}>
        <div className="surface-subtle">
          <div className="stat">
            <span className="label">Current streak</span>
            <span>{streak} days</span>
          </div>
          <div className="stat">
            <span className="label">Longest streak</span>
            <span>{longest} days</span>
          </div>
          <div className="stat">
            <span className="label">Readings</span>
            <span>{profile?.readingsCount ?? 0}</span>
          </div>
          <div className="stat">
            <span className="label">Journal entries</span>
            <span>{profile?.journalEntriesCount ?? 0}</span>
          </div>
          {profile?.dailyReminderEnabled && (
            <div className="chip" style={{ marginTop: 8 }}>
              Reminder set for {profile.reminderTime ?? '09:00'}
            </div>
          )}
        </div>

        <div className="surface-subtle" style={{ display: 'grid', gap: 8 }}>
          <div className="muted">Last touchpoints</div>
          {lastReading ? (
            <div>
              <div className="label">Reading</div>
              <div style={{ fontWeight: 600 }}>{lastReading.spreadType}</div>
              <div className="muted">{lastReading.question ?? 'No question set'}</div>
            </div>
          ) : (
            <div className="muted">No readings saved yet.</div>
          )}
          <div className="divider" />
          {lastJournal ? (
            <div>
              <div className="label">Journal</div>
              <div className="muted">{lastJournal.content.slice(0, 120)}</div>
            </div>
          ) : (
            <div className="muted">No journal entries yet.</div>
          )}
          <div style={{ display: 'flex', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
            <Button variant="ghost" onClick={() => setPage('history')}>
              View history
            </Button>
            <Button variant="outline" onClick={() => setPage('journal')}>
              Add journal note
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

