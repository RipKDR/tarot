const MOODS = [
  'anxious',
  'hopeful',
  'confused',
  'peaceful',
  'excited',
  'sad',
  'frustrated',
  'grateful',
] as const

export type Mood = (typeof MOODS)[number]

interface Props {
  value?: Mood
  onChange: (mood: Mood) => void
}

export function MoodSelector({ value, onChange }: Props) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {MOODS.map((mood) => (
        <button
          key={mood}
          type="button"
          className={`mm-btn ${value === mood ? 'mm-btn-primary' : 'mm-btn-ghost'}`}
          onClick={() => onChange(mood)}
        >
          {mood}
        </button>
      ))}
    </div>
  )
}

