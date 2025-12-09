import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Page = 'home' | 'reading' | 'journal' | 'history' | 'settings'

interface UIState {
  page: Page
  setPage: (page: Page) => void
  showContext: boolean
  toggleContext: () => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      page: 'home',
      showContext: true,
      setPage: (page) => set({ page }),
      toggleContext: () => set((state) => ({ showContext: !state.showContext })),
    }),
    {
      name: 'mm-ui',
    },
  ),
)

