import { motion } from 'framer-motion'
import type { SavedReadingCard, SpreadConfig } from '../../types'
import { TarotCard } from './TarotCard'

interface CardSpreadProps {
  spread: SpreadConfig
  cards: SavedReadingCard[]
}

export function CardSpread({ spread, cards }: CardSpreadProps) {
  return (
    <div className="card-grid">
      {cards.map((card) => {
        const position = spread.positions[card.position - 1]
        return (
          <motion.div
            className="panel card"
            key={card.position}
            initial={{ opacity: 0, y: 10, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.25, delay: card.position * 0.05 }}
          >
            <div className="muted">{position?.name ?? `Card ${card.position}`}</div>
            <TarotCard cardId={card.cardId} isReversed={card.isReversed} />
          </motion.div>
        )
      })}
    </div>
  )
}

