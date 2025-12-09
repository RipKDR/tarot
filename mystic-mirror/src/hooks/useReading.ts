import { useCallback } from 'react'
import { TAROT_CARDS } from '../data/tarotCards'
import { SPREADS } from '../data/spreads'
import { useReadingStore } from '../stores/readingStore'
import type { SavedReadingCard } from '../types'

function sampleCards(count: number): SavedReadingCard[] {
  const available = [...TAROT_CARDS]
  const drawn: SavedReadingCard[] = []
  for (let i = 0; i < count; i += 1) {
    const idx = Math.floor(Math.random() * available.length)
    const [card] = available.splice(idx, 1)
    drawn.push({
      position: i + 1,
      cardId: card.id,
      isReversed: Math.random() < 0.45,
    })
  }
  return drawn
}

export function useReading() {
  const store = useReadingStore()

  const drawForSpread = useCallback(
    (spreadKey: string) => {
      const spread = SPREADS[spreadKey]
      if (!spread) throw new Error('Spread not found')
      const cards = sampleCards(spread.cardCount)
      store.setCards(cards)
      store.setStatus('drawn')
    },
    [store],
  )

  return {
    ...store,
    drawForSpread,
  }
}

