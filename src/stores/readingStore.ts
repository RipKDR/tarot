import { create } from 'zustand';
import type { Spread } from '@/data/spreads';

export type ReadingStage = 'intention' | 'churn' | 'shuffle' | 'draw' | 'reveal' | 'interpretation' | 'complete';

interface DrawnCard {
  position: number;
  cardId: number;
  isReversed: boolean;
}

interface ReadingState {
  stage: ReadingStage;
  selectedSpread: Spread | null;
  intention: string;
  selectedDeck: 'classic' | 'botanical' | 'geometric';
  isShuffling: boolean;
  drawnCards: DrawnCard[];
  interpretation: string;

  // Actions
  setStage: (stage: ReadingStage) => void;
  setSpread: (spread: Spread) => void;
  setIntention: (intention: string) => void;
  setDeck: (deck: 'classic' | 'botanical' | 'geometric') => void;
  toggleShuffle: (isShuffling: boolean) => void;
  drawCard: (card: DrawnCard) => void;
  setInterpretation: (text: string) => void;
  resetReading: () => void;
}

export const useReadingStore = create<ReadingState>((set) => ({
  stage: 'intention',
  selectedSpread: null,
  intention: '',
  selectedDeck: 'classic',
  isShuffling: false,
  drawnCards: [],
  interpretation: '',

  setStage: (stage) => set({ stage }),
  setSpread: (spread) => set({ selectedSpread: spread }),
  setIntention: (intention) => set({ intention }),
  setDeck: (deck) => set({ selectedDeck: deck }),
  toggleShuffle: (isShuffling) => set({ isShuffling }),
  drawCard: (card) => set((state) => ({ drawnCards: [...state.drawnCards, card] })),
  setInterpretation: (text) => set({ interpretation: text }),
  resetReading: () => set({
    stage: 'intention',
    selectedSpread: null,
    intention: '',
    isShuffling: false,
    drawnCards: [],
    interpretation: ''
  })
}));
