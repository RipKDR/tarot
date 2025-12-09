import { useEffect, useState } from 'react'
import { useUserStore } from '../stores/userStore'
import { DECKS } from '../data/decks'
import { Button } from '../components/ui/Button'

export function SettingsPage() {
  const { profile, loadProfile, updateProfile } = useUserStore()
  const [displayName, setDisplayName] = useState('')
  const [preferredDeck, setPreferredDeck] = useState('rider-waite')
  const [dailyReminderEnabled, setDailyReminderEnabled] = useState(false)
  const [reminderTime, setReminderTime] = useState('09:00')

  useEffect(() => {
    void loadProfile()
  }, [loadProfile])

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName ?? '')
      setPreferredDeck(profile.preferredDeck)
      setDailyReminderEnabled(profile.dailyReminderEnabled)
      setReminderTime(profile.reminderTime ?? '09:00')
    }
  }, [profile])
  /* eslint-enable react-hooks/set-state-in-effect */

  const save = async () => {
    await updateProfile({ displayName, preferredDeck, dailyReminderEnabled, reminderTime })
  }

  return (
    <div className="panel section">
      <h2>Settings</h2>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <label className="mm-input-wrapper">
          <div className="mm-input-label">Display name</div>
          <input
            className="mm-input"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="How should we address you?"
          />
        </label>
        <label className="mm-input-wrapper">
          <div className="mm-input-label">Preferred deck</div>
          <select
            className="mm-input"
            value={preferredDeck}
            onChange={(e) => setPreferredDeck(e.target.value)}
          >
            {DECKS.map((deck) => (
              <option key={deck.id} value={deck.id}>
                {deck.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div style={{ marginTop: 12 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input
            type="checkbox"
            checked={dailyReminderEnabled}
            onChange={(e) => setDailyReminderEnabled(e.target.checked)}
          />
          Daily reminder
        </label>
        {dailyReminderEnabled && (
          <label className="mm-input-wrapper" style={{ marginTop: 8, maxWidth: 200 }}>
            <div className="mm-input-label">Reminder time</div>
            <input
              className="mm-input"
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
            />
          </label>
        )}
      </div>

      <div style={{ marginTop: 16 }}>
        <Button onClick={save}>Save settings</Button>
      </div>
    </div>
  )
}

