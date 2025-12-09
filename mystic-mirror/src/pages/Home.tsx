import { useEffect } from 'react'
import { useUserStore } from '../stores/userStore'
import { ReadingHistory } from '../components/reading/ReadingHistory'
import { Button } from '../components/ui/Button'
import { useUIStore } from '../stores/uiStore'
import { EngagementPanel } from '../components/engagement/EngagementPanel'

export function Home() {
  const { profile, loadProfile } = useUserStore()
  const { setPage } = useUIStore()

  useEffect(() => {
    void loadProfile()
  }, [loadProfile])

  return (
    <div className="grid" style={{ gap: 16 }}>
      <section className="hero">
        <div className="panel hero-card">
          <div className="pill">Mystic Mirror</div>
          <h1>Personalized tarot, grounded in your story.</h1>
          <p className="muted">
            Set your intention, pull a spread, and let Gemini weave in your journal and past readings to
            mirror what matters right now.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
            <Button onClick={() => setPage('reading')}>Start a reading</Button>
            <Button variant="ghost" onClick={() => setPage('journal')}>
              Add a journal note
            </Button>
          </div>
          <div className="badge-row" style={{ marginTop: 14 }}>
            <div className="pill">Streak: {profile?.currentStreak ?? 0} days</div>
            <div className="pill">Readings: {profile?.readingsCount ?? 0}</div>
            <div className="pill">Journal entries: {profile?.journalEntriesCount ?? 0}</div>
          </div>
        </div>
      </section>

      <EngagementPanel />
      <ReadingHistory />
    </div>
  )
}

