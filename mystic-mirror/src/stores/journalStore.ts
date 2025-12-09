import { create } from 'zustand'
import type { JournalEntry } from '../types'
import { db } from '../services/database'
import { nanoid } from '../utils/id'

interface JournalState {
  entries: JournalEntry[]
  loading: boolean
  loadEntries: () => Promise<void>
  addEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => Promise<JournalEntry>
}

export const useJournalStore = create<JournalState>((set) => ({
  entries: [],
  loading: false,
  loadEntries: async () => {
    set({ loading: true })
    const entries = await db.journalEntries.orderBy('createdAt').reverse().toArray()
    set({ entries, loading: false })
  },
  addEntry: async (entry) => {
    const newEntry: JournalEntry = {
      id: nanoid(),
      createdAt: new Date(),
      ...entry,
    }
    await db.journalEntries.put(newEntry)
    set((state) => ({ entries: [newEntry, ...state.entries] }))
    return newEntry
  },
}))

