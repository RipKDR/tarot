import { DECKS } from '../../data/decks'
import { Button } from '../ui/Button'

interface DeckSelectorProps {
  value: string
  onChange: (deckId: string) => void
}

export function DeckSelector({ value, onChange }: DeckSelectorProps) {
  return (
    <div className="panel card">
      <div className="muted">Deck style</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
        {DECKS.map((deck) => (
          <Button
            key={deck.id}
            variant={deck.id === value ? 'primary' : 'ghost'}
            onClick={() => onChange(deck.id)}
          >
            {deck.name}
          </Button>
        ))}
      </div>
      <div style={{ marginTop: 8, color: 'var(--text-secondary)' }}>
        {DECKS.find((d) => d.id === value)?.aesthetic}
      </div>
    </div>
  )
}

