import { useEffect, useState } from 'react'
import { db, ensureDefaultDecks } from '../services/database'
import { DECKS } from '../data/decks'

export function useDatabase() {
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const init = async () => {
      try {
        await db.open()
        await ensureDefaultDecks(DECKS)
        setReady(true)
      } catch (err) {
        setError(err as Error)
      }
    }
    void init()
  }, [])

  return { db, ready, error }
}

