import Dexie, { type Table } from 'dexie'
import type { JournalEntry, SavedReading, UserProfile, DeckDefinition } from '../types'

export class MysticMirrorDB extends Dexie {
  users!: Table<UserProfile, string>
  journalEntries!: Table<JournalEntry, string>
  readings!: Table<SavedReading, string>
  decks!: Table<DeckDefinition, string>

  constructor() {
    super('MysticMirrorDB')
    this.version(1).stores({
      users: 'id, createdAt',
      journalEntries: 'id, createdAt, linkedReadingId',
      readings: 'id, createdAt, spreadType',
      decks: 'id',
    })
  }
}

export const db = new MysticMirrorDB()

// Helper to ensure base records exist
export async function ensureDefaultDecks(defaultDecks: DeckDefinition[]) {
  const existing = await db.decks.toArray()
  if (!existing.length) {
    await db.decks.bulkAdd(defaultDecks)
  }
}

