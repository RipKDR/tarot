import Dexie, { type Table } from 'dexie';

export interface JournalEntry {
  id: string;
  createdAt: Date;
  content: string;
  mood?: 'anxious' | 'hopeful' | 'confused' | 'peaceful' | 'excited' | 'sad' | 'frustrated' | 'grateful';
  tags: string[];
  linkedReadingId?: string;
}

export interface SavedReading {
  id: string;
  createdAt: Date;
  spreadId: string;
  question?: string;
  cards: {
    position: number;
    cardId: number;
    isReversed: boolean;
  }[];
  interpretation: string;
  deckUsed: string;
  userNote?: string;
}

export interface UserProfile {
  id: string;
  displayName: string;
  createdAt: Date;
  preferredDeck: string;
  dailyReminderEnabled: boolean;
  reminderTime?: string;
  readingsCount: number;
  journalEntriesCount: number;
  currentStreak: number;
  longestStreak: number;
  themes: string[];
}

export class MysticMirrorDB extends Dexie {
  journalEntries!: Table<JournalEntry>;
  readings!: Table<SavedReading>;
  userProfile!: Table<UserProfile>;

  constructor() {
    super('MysticMirrorDB');
    this.version(1).stores({
      journalEntries: 'id, createdAt, mood, *tags',
      readings: 'id, createdAt, spreadId',
      userProfile: 'id'
    });
  }
}

export const db = new MysticMirrorDB();
