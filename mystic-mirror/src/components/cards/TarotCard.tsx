import { TAROT_CARDS } from '../../data/tarotCards'

interface TarotCardProps {
  cardId: number
  isReversed?: boolean
}

export function TarotCard({ cardId, isReversed }: TarotCardProps) {
  const card = TAROT_CARDS.find((c) => c.id === cardId)
  if (!card) return null
  return (
    <div className="panel" style={{ padding: 12, textAlign: 'center' }}>
      <div style={{ fontWeight: 700 }}>{card.name}</div>
      <div className="muted">{card.arcana === 'major' ? 'Major Arcana' : card.suit}</div>
      {isReversed && <div className="accent">Reversed</div>}
      <div style={{ marginTop: 6, color: 'var(--text-secondary)' }}>
        {isReversed ? card.meaning.reversed : card.meaning.upright}
      </div>
      <div className="muted" style={{ marginTop: 6, fontSize: '0.9rem' }}>
        Keywords: {(isReversed ? card.keywords.reversed : card.keywords.upright).slice(0, 3).join(', ')}
      </div>
      {card.element && (
        <div className="chip" style={{ marginTop: 8, justifyContent: 'center' }}>
          {card.element} {card.zodiac ? `· ${card.zodiac}` : ''}
        </div>
      )}
    </div>
  )
}

