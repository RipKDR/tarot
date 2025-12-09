import { useEffect, useState } from 'react'
import { db } from '../services/database'
import type { JournalEntry, SavedReading } from '../types'

interface ContextResult {
  context: string
  loading: boolean
  error: Error | null
}

export function useContextBlock(question?: string): ContextResult {
  const [context, setContext] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const build = async () => {
      try {
        setLoading(true)
        setError(null)
        const journals = await db.journalEntries.orderBy('createdAt').reverse().limit(5).toArray()
        const readings = await db.readings.orderBy('createdAt').reverse().limit(3).toArray()
        const contextLines = [question ? `Current question: ${question}` : null, renderJournals(journals), renderReadings(readings)].filter(
          Boolean,
        )
        setContext(contextLines.join('\n'))
        setLoading(false)
      } catch (err) {
        setError(err as Error)
        setLoading(false)
      }
    }
    void build()
  }, [question])

  return { context, loading, error }
}

function renderJournals(entries: JournalEntry[]) {
  if (!entries.length) return 'No recent journal entries.'
  return `Recent journal notes:\n${entries
    .map((e) => {
      const mood = e.mood ? ` · mood: ${e.mood}` : ''
      const tags = e.tags?.length ? ` · tags: ${e.tags.join(', ')}` : ''
      return `- ${e.createdAt.toString().slice(0, 10)}${mood}${tags}: ${e.content.slice(0, 140)}`
    })
    .join('\n')}`
}

function renderReadings(readings: SavedReading[]) {
  if (!readings.length) return 'No recent readings logged.'
  return `Recent readings:\n${readings
    .map(
      (r) =>
        `- ${r.spreadType} (${r.createdAt.toString().slice(0, 10)}): ${r.question ?? 'No question set'} · cards: ${r.cards
          .map((c) => c.cardId)
          .join(', ')}`,
    )
    .join('\n')}`
}

