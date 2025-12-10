import { create } from 'zustand';
import type { UserProfile } from '@/services/database';

interface UserState {
  profile: UserProfile | null;
  isLoading: boolean;

  setProfile: (profile: UserProfile) => void;
  updatePreferences: (prefs: Partial<UserProfile>) => void;
  setLoading: (loading: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  isLoading: true,

  setProfile: (profile) => set({ profile, isLoading: false }),
  updatePreferences: (prefs) => set((state) => ({
    profile: state.profile ? { ...state.profile, ...prefs } : null
  })),
  setLoading: (loading) => set({ isLoading: loading })
}));
