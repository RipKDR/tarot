import { useState } from 'react'
import { Button } from '../ui/Button'

interface TagInputProps {
  value: string[]
  onChange: (tags: string[]) => void
}

export function TagInput({ value, onChange }: TagInputProps) {
  const [draft, setDraft] = useState('')

  const addTag = () => {
    const clean = draft.trim()
    if (!clean || value.includes(clean)) return
    onChange([...value, clean])
    setDraft('')
  }

  const removeTag = (tag: string) => onChange(value.filter((t) => t !== tag))

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input
          className="mm-input"
          placeholder="Add a tag (e.g., work, relationship, health)"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              addTag()
            }
          }}
        />
        <Button type="button" variant="ghost" onClick={addTag} disabled={!draft.trim()}>
          Add
        </Button>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
        {value.map((tag) => (
          <Button key={tag} variant="ghost" size="md" type="button" onClick={() => removeTag(tag)}>
            #{tag} ✕
          </Button>
        ))}
      </div>
    </div>
  )
}

