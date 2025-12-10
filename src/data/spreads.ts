export interface SpreadPosition {
  id: number;
  name: string;
  description: string;
}

export interface Spread {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  positions: SpreadPosition[];
}

export const SPREADS: Record<string, Spread> = {
  daily: {
    id: 'daily',
    name: 'Daily Draw',
    description: 'A single card to guide your day',
    cardCount: 1,
    positions: [
      { id: 1, name: 'Todays Guidance', description: 'The energy or lesson for today' }
    ]
  },
  
  pastPresentFuture: {
    id: 'pastPresentFuture',
    name: 'Past, Present, Future',
    description: 'Understand your timeline',
    cardCount: 3,
    positions: [
      { id: 1, name: 'Past', description: 'What has led you here' },
      { id: 2, name: 'Present', description: 'Where you are now' },
      { id: 3, name: 'Future', description: 'Where you are headed' }
    ]
  },
  
  crossroads: {
    id: 'crossroads',
    name: 'The Crossroads',
    description: 'Guidance when facing a decision',
    cardCount: 3,
    positions: [
      { id: 1, name: 'Option A', description: 'One path forward' },
      { id: 2, name: 'The Guidance', description: 'What to consider' },
      { id: 3, name: 'Option B', description: 'The other path' }
    ]
  },
  
  relationship: {
    id: 'relationship',
    name: 'Relationship Insight',
    description: 'Explore the dynamics between you and another',
    cardCount: 5,
    positions: [
      { id: 1, name: 'You', description: 'Your energy in this connection' },
      { id: 2, name: 'Them', description: 'Their energy' },
      { id: 3, name: 'The Connection', description: 'What binds you' },
      { id: 4, name: 'The Challenge', description: 'What to navigate' },
      { id: 5, name: 'The Potential', description: 'Where this could go' }
    ]
  },
  
  career: {
    id: 'career',
    name: 'Career Path',
    description: 'Clarity on your professional journey',
    cardCount: 6,
    positions: [
      { id: 1, name: 'Current Situation', description: 'Where you stand' },
      { id: 2, name: 'Obstacles', description: 'What blocks you' },
      { id: 3, name: 'Foundation', description: 'Your strengths' },
      { id: 4, name: 'Goal', description: 'What you are working toward' },
      { id: 5, name: 'Environment', description: 'External influences' },
      { id: 6, name: 'Outcome', description: 'Likely result on current path' }
    ]
  },
  
  celticCross: {
    id: 'celticCross',
    name: 'Celtic Cross',
    description: 'A comprehensive deep-dive reading',
    cardCount: 10,
    positions: [
      { id: 1, name: 'Present', description: 'The heart of the matter' },
      { id: 2, name: 'Challenge', description: 'What crosses you' },
      { id: 3, name: 'Foundation', description: 'The root of the situation' },
      { id: 4, name: 'Recent Past', description: 'What is passing away' },
      { id: 5, name: 'Possibilities', description: 'What could manifest' },
      { id: 6, name: 'Near Future', description: 'What is approaching' },
      { id: 7, name: 'Your Attitude', description: 'How you see this' },
      { id: 8, name: 'External Influences', description: 'Others and environment' },
      { id: 9, name: 'Hopes and Fears', description: 'Inner desires and anxieties' },
      { id: 10, name: 'Outcome', description: 'The culmination' }
    ]
  }
};
