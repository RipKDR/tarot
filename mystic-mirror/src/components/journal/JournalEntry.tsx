import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useJournalStore } from '../../stores/journalStore'
import { useUserStore } from '../../stores/userStore'
import { MoodSelector, type Mood } from './MoodSelector'
import { Button } from '../ui/Button'
import { TagInput } from './TagInput'
import { db } from '../../services/database'
import type { SavedReading } from '../../types'

export function JournalEntry() {
  const { addEntry } = useJournalStore()
  const [content, setContent] = useState('')
  const [mood, setMood] = useState<Mood | undefined>()
  const [saving, setSaving] = useState(false)
  const { profile, updateProfile } = useUserStore()
  const [tags, setTags] = useState<string[]>([])
  const [linkedReadingId, setLinkedReadingId] = useState<string | undefined>()
  const [recentReadings, setRecentReadings] = useState<SavedReading[]>([])

  useEffect(() => {
    const load = async () => {
      const readings = await db.readings.orderBy('createdAt').reverse().limit(5).toArray()
      setRecentReadings(readings)
    }
    void load()
  }, [])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    setSaving(true)
    await addEntry({ content, mood, tags, linkedReadingId })
    if (profile) {
      await updateProfile({ journalEntriesCount: (profile.journalEntriesCount ?? 0) + 1 })
    }
    setContent('')
    setMood(undefined)
    setTags([])
    setLinkedReadingId(undefined)
    setSaving(false)
  }

  return (
    <form className="panel section" onSubmit={submit}>
      <div className="muted">New journal note</div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Capture what you’re feeling..."
        style={{
          width: '100%',
          minHeight: 100,
          padding: 12,
          background: 'var(--bg-secondary)',
          color: 'var(--text-primary)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
          marginTop: 8,
        }}
      />
      <div style={{ marginTop: 10 }}>
        <div className="muted" style={{ marginBottom: 6 }}>
          Mood
        </div>
        <MoodSelector value={mood} onChange={setMood} />
      </div>
      <div style={{ marginTop: 12 }}>
        <div className="muted" style={{ marginBottom: 6 }}>
          Link to a reading
        </div>
        <select
          className="mm-input"
          value={linkedReadingId ?? ''}
          onChange={(e) => setLinkedReadingId(e.target.value || undefined)}
        >
          <option value="">No link</option>
          {recentReadings.map((reading) => (
            <option key={reading.id} value={reading.id}>
              {reading.spreadType} — {reading.question ?? 'No question'}
            </option>
          ))}
        </select>
      </div>
      <div style={{ marginTop: 12 }}>
        <div className="muted" style={{ marginBottom: 6 }}>
          Tags
        </div>
        <TagInput value={tags} onChange={setTags} />
      </div>
      <div style={{ marginTop: 12 }}>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save entry'}
        </Button>
      </div>
    </form>
  )
}

