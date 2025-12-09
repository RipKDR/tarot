import { useEffect } from 'react'
import { useJournalStore } from '../../stores/journalStore'

export function JournalList() {
  const { entries, loadEntries, loading } = useJournalStore()

  useEffect(() => {
    void loadEntries()
  }, [loadEntries])

  if (loading) {
    return (
      <div className="panel section">
        <div className="muted">Loading journal...</div>
      </div>
    )
  }

  if (!entries.length) {
    return (
      <div className="panel section">
        <div className="muted">No entries yet.</div>
      </div>
    )
  }

  return (
    <div className="panel section">
      <div className="muted">Recent journal entries</div>
      <div className="grid">
        {entries.map((entry) => (
          <div key={entry.id} className="panel card">
            <div style={{ fontWeight: 700 }}>{new Date(entry.createdAt).toLocaleDateString()}</div>
            {entry.mood && <div className="pill">{entry.mood}</div>}
            <div style={{ marginTop: 8, color: 'var(--text-secondary)' }}>{entry.content}</div>
            {entry.tags?.length ? (
              <div className="badge-row" style={{ marginTop: 8 }}>
                {entry.tags.map((tag) => (
                  <div key={tag} className="pill">
                    #{tag}
                  </div>
                ))}
              </div>
            ) : null}
            {entry.linkedReadingId && (
              <div className="muted" style={{ marginTop: 6, fontSize: '0.9rem' }}>
                Linked to reading: {entry.linkedReadingId}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

