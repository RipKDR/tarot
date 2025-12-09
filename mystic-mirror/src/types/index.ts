export type Arcana = 'major' | 'minor'
export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles'

export interface TarotCard {
  id: number
  name: string
  arcana: Arcana
  suit?: Suit
  number?: number
  keywords: {
    upright: string[]
    reversed: string[]
  }
  meaning: {
    upright: string
    reversed: string
  }
  element?: string
  zodiac?: string
  imageUrl: string
}

export interface SpreadPosition {
  id: number
  name: string
  description: string
}

export interface SpreadConfig {
  name: string
  description: string
  cardCount: number
  positions: SpreadPosition[]
}

export interface JournalEntry {
  id: string
  createdAt: Date
  content: string
  mood?: 'anxious' | 'hopeful' | 'confused' | 'peaceful' | 'excited' | 'sad' | 'frustrated' | 'grateful'
  tags?: string[]
  linkedReadingId?: string
}

export interface SavedReadingCard {
  position: number
  cardId: number
  isReversed: boolean
}

export interface SavedReading {
  id: string
  createdAt: Date
  spreadType: string
  question?: string
  cards: SavedReadingCard[]
  interpretation: string
  deckUsed: string
  userNote?: string
}

export interface UserProfile {
  id: string
  displayName?: string
  createdAt: Date
  preferredDeck: string
  dailyReminderEnabled: boolean
  reminderTime?: string
  readingsCount: number
  journalEntriesCount: number
  currentStreak: number
  longestStreak: number
  themes: string[]
}

export interface DeckDefinition {
  id: string
  name: string
  aesthetic: string
  cardBackUrl: string
}

