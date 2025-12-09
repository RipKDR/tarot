import { create } from 'zustand'
import type { SavedReading, SavedReadingCard } from '../types'
import { db } from '../services/database'
import { nanoid } from '../utils/id'

type ReadingStatus = 'idle' | 'shuffling' | 'drawn' | 'interpreted'

interface ReadingState {
  spreadType: string
  question?: string
  deckUsed: string
  cards: SavedReadingCard[]
  interpretation?: string
  reflectionPrompt?: string
  status: ReadingStatus
  setSpreadType: (spread: string) => void
  setQuestion: (q?: string) => void
  setDeckUsed: (deck: string) => void
  setCards: (cards: SavedReadingCard[]) => void
  setInterpretation: (text: string) => void
  setReflectionPrompt: (text: string) => void
  setStatus: (status: ReadingStatus) => void
  saveReading: () => Promise<SavedReading>
  reset: () => void
}

const initialState = {
  spreadType: 'daily',
  question: undefined as string | undefined,
  deckUsed: 'rider-waite',
  cards: [],
  interpretation: undefined as string | undefined,
  reflectionPrompt: undefined as string | undefined,
  status: 'idle' as ReadingStatus,
}

export const useReadingStore = create<ReadingState>((set, get) => ({
  ...initialState,
  setSpreadType: (spread) => set({ spreadType: spread }),
  setQuestion: (q) => set({ question: q }),
  setDeckUsed: (deck) => set({ deckUsed: deck }),
  setCards: (cards) => set({ cards }),
  setInterpretation: (text) => set({ interpretation: text }),
  setReflectionPrompt: (text) => set({ reflectionPrompt: text }),
  setStatus: (status) => set({ status }),
  saveReading: async () => {
    const { spreadType, question, cards, interpretation, deckUsed, reflectionPrompt } = get()
    const reading: SavedReading = {
      id: nanoid(),
      createdAt: new Date(),
      spreadType,
      question,
      cards,
      interpretation: interpretation ?? '',
      deckUsed,
      userNote: reflectionPrompt,
    }
    await db.readings.put(reading)
    return reading
  },
  reset: () => set(initialState),
}))

