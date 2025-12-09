import { create } from 'zustand'
import type { UserProfile } from '../types'
import { db } from '../services/database'

interface UserState {
  profile: UserProfile | null
  loading: boolean
  loadProfile: () => Promise<void>
  updateProfile: (partial: Partial<UserProfile>) => Promise<void>
}

const defaultProfile = (): UserProfile => ({
  id: 'local-user',
  createdAt: new Date(),
  preferredDeck: 'rider-waite',
  dailyReminderEnabled: false,
  readingsCount: 0,
  journalEntriesCount: 0,
  currentStreak: 0,
  longestStreak: 0,
  themes: [],
})

export const useUserStore = create<UserState>((set, get) => ({
  profile: null,
  loading: false,
  loadProfile: async () => {
    set({ loading: true })
    let profile = await db.users.get('local-user')
    if (!profile) {
      profile = defaultProfile()
      await db.users.put(profile)
    }
    set({ profile, loading: false })
  },
  updateProfile: async (partial) => {
    const current = get().profile ?? defaultProfile()
    const next = { ...current, ...partial }
    await db.users.put(next)
    set({ profile: next })
  },
}))

