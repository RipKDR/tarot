# BMAD Meta MVP Prompt: Mystic Mirror - Tarot Reading Web App

> **Copy and paste this entire document to an AI assistant to begin building the application.**

---

## Project Brief

Build **Mystic Mirror**, a deeply personalized tarot reading web application that genuinely *knows* its users through persistent memory of their journal entries, life context, and past readings. This is NOT a random card generator—it's a wise digital companion that weaves the user's ongoing story into every reading.

### Core Philosophy

- **Memory-Driven Personalization**: The app remembers everything the user shares and references it naturally in readings
- **Authenticity Over Gimmicks**: Real tarot knowledge, thoughtful interpretations, no clichés
- **Tool for Self-Reflection**: Genuine psychological value through pattern recognition and insight
- **Premium Experience**: Dark mystical aesthetic that feels luxurious, not cheap

---

## Technical Stack

### Framework & Core

- **Vite + React** with TypeScript
- **Zustand** for state management
- **IndexedDB** (via Dexie.js) for persistent offline storage
- **Google Gemini API** for personalized interpretations
  - API Key: `AIzaSyB8Fdo4tMpvmMpkr4SwHYZPdSJGlKXJA5Y`

### UI/UX

- **Framer Motion** for fluid animations (card shuffles, reveals, transitions)
- **Radix UI** primitives for accessible components
- **CSS Variables** for theming (dark mystical palette)
- **Google Fonts**: Inter (UI), Cormorant Garamond (headings/mystical text)

### Data Persistence

- **IndexedDB** stores: user profile, journal entries, reading history, deck preferences
- **Optional cloud sync** via simple auth (future enhancement)

---

## Design System

### Color Palette (Dark Mystical)

```css
:root {
  /* Backgrounds */
  --bg-primary: #0a0a0f;          /* Deep void black */
  --bg-secondary: #12121a;        /* Slightly lifted */
  --bg-card: #1a1a24;             /* Card surfaces */
  --bg-elevated: #22222e;         /* Modals, dropdowns */
  
  /* Accent Colors */
  --accent-gold: #c9a227;         /* Primary accent - warm gold */
  --accent-gold-dim: #8b7019;     /* Muted gold */
  --accent-purple: #6b4c9a;       /* Secondary - mystic purple */
  --accent-purple-dim: #4a3570;   /* Muted purple */
  
  /* Text */
  --text-primary: #e8e6e3;        /* Primary text - warm white */
  --text-secondary: #9a9590;      /* Secondary text */
  --text-muted: #5c5955;          /* Disabled/hints */
  --text-accent: #c9a227;         /* Highlighted text */
  
  /* Borders & Effects */
  --border-subtle: rgba(201, 162, 39, 0.15);
  --border-accent: rgba(201, 162, 39, 0.4);
  --glow-gold: 0 0 20px rgba(201, 162, 39, 0.3);
  --glow-purple: 0 0 20px rgba(107, 76, 154, 0.3);
  
  /* Gradients */
  --gradient-mystic: linear-gradient(135deg, #0a0a0f 0%, #1a1528 50%, #0a0a0f 100%);
  --gradient-gold: linear-gradient(135deg, #c9a227 0%, #8b7019 100%);
}
```

### Typography

```css
/* Headings - Elegant serif */
font-family: 'Cormorant Garamond', serif;
letter-spacing: 0.05em;

/* Body - Clean modern */
font-family: 'Inter', sans-serif;
line-height: 1.6;
```

### Micro-Interactions

- Cards have subtle float animation on hover
- Gold glow pulses gently on interactive elements
- Page transitions use smooth fade + subtle scale
- Card shuffle uses realistic 3D flip animations
- Text reveals use staggered character animation for mystical feel

---

## Core Features

### 1. Tarot Reading Engine

#### Supported Spreads

| Spread | Cards | Use Case |
|--------|-------|----------|
| **Daily Draw** | 1 | Quick daily insight |
| **Past-Present-Future** | 3 | Timeline perspective |
| **The Crossroads** | 3 | Decision making (Option A / Advice / Option B) |
| **Relationship Insight** | 5 | You / Them / Connection / Challenge / Potential |
| **Celtic Cross** | 10 | Deep comprehensive reading |
| **Career Path** | 6 | Current / Obstacle / Foundation / Goal / Environment / Outcome |

#### Reading Flow

1. **Intention Setting**: User optionally types what's on their mind (feeds into AI context)
2. **Deck Selection**: Choose from available deck styles
3. **Shuffle Animation**: Interactive shuffle (click/tap to stop)
4. **Card Drawing**: Cards slide into spread positions with reveal animation
5. **Interpretation**: AI-generated reading that naturally references user's context
6. **Expand Option**: "Tell me more about [card]" for deeper dive on individual cards
7. **Reflection Prompt**: Optional journaling prompt based on the reading
8. **Save Reading**: Stored with date, question, cards, interpretation

#### Card Data Structure

```typescript
interface TarotCard {
  id: number;                    // 0-77
  name: string;                  // "The Fool", "Two of Cups", etc.
  arcana: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
  number?: number;               // For minor arcana
  keywords: {
    upright: string[];
    reversed: string[];
  };
  meaning: {
    upright: string;
    reversed: string;
  };
  element?: string;              // Fire, Water, Air, Earth
  zodiac?: string;               // Associated zodiac sign
  imageUrl: string;              // Path to card image
}
```

### 2. Context Memory System

#### Journal Entries

```typescript
interface JournalEntry {
  id: string;
  createdAt: Date;
  content: string;
  mood?: 'anxious' | 'hopeful' | 'confused' | 'peaceful' | 'excited' | 'sad' | 'frustrated' | 'grateful';
  tags?: string[];               // User-created tags like "work", "relationship", "health"
  linkedReadingId?: string;      // If journaling after a reading
}
```

#### Reading History

```typescript
interface SavedReading {
  id: string;
  createdAt: Date;
  spreadType: string;
  question?: string;
  cards: {
    position: number;
    cardId: number;
    isReversed: boolean;
  }[];
  interpretation: string;
  deckUsed: string;
  userNote?: string;             // Post-reading reflection
}
```

#### Context Building for AI

When generating an interpretation, pull:

- Last 5 journal entries
- Most recent 3 readings (if relevant themes)
- Any explicitly tagged themes user cares about
- Current question/intention

### 3. AI Interpretation Engine

#### Prompt Template for Gemini

```
You are a wise, intuitive tarot reader speaking directly to the person in front of you. Your tone is warm, grounded, and naturally conversational—like a trusted friend who happens to be deeply attuned to the cards.

CONTEXT ABOUT THIS PERSON:
{contextBlock}

TODAY'S READING:
- Spread: {spreadType}
- Their question/intention: {userQuestion}
- Cards drawn: {cardsWithPositions}

INTERPRETATION GUIDELINES:
1. Speak TO them, not about them. Use "you" naturally.
2. Reference their context NATURALLY—don't say "based on your journal entries" but rather weave their themes seamlessly: "Given what you've been navigating with your career lately..."
3. Each card's meaning should connect to their specific situation, not generic descriptions.
4. For reversed cards, frame as invitations for reflection, not doom.
5. Balance honesty with compassion—tarot is a mirror, not a magic 8-ball.
6. End with something actionable or a genuine question for their reflection.
7. Keep the total response between 200-400 words depending on spread complexity.

Write the interpretation now:
```

### 4. Deck Options

Include 3 visually distinct deck styles (user chooses):

| Deck Name | Aesthetic | Card Back |
|-----------|-----------|-----------|
| **Classic Rider-Waite** | Traditional gold/blue illustrations | Ornate golden pattern on navy |
| **Midnight Botanical** | Dark floral interpretations, art nouveau style | Black with silver botanical linework |
| **Geometric Cosmos** | Minimalist geometric designs, constellation themes | Deep purple with star map pattern |

> **Note for implementation**: Use high-quality public domain or properly licensed card images. Rider-Waite-Smith deck is public domain in many jurisdictions. For other decks, generate placeholder designs or use licensed assets.

### 5. User Profile & Settings

```typescript
interface UserProfile {
  id: string;
  displayName?: string;
  createdAt: Date;
  preferredDeck: string;
  dailyReminderEnabled: boolean;
  reminderTime?: string;         // "09:00"
  readingsCount: number;
  journalEntriesCount: number;
  currentStreak: number;         // Days of consecutive use
  longestStreak: number;
  themes: string[];              // Auto-detected recurring themes
}
```

---

## Application Structure

```
src/
├── components/
│   ├── cards/
│   │   ├── TarotCard.tsx        # Individual card with flip animation
│   │   ├── CardSpread.tsx       # Spread layout component
│   │   ├── ShuffleAnimation.tsx # Interactive shuffle
│   │   └── DeckSelector.tsx     # Deck style picker
│   ├── reading/
│   │   ├── ReadingFlow.tsx      # Main reading orchestrator
│   │   ├── IntentionInput.tsx   # Question/intention capture
│   │   ├── SpreadSelector.tsx   # Choose reading type
│   │   ├── Interpretation.tsx   # AI response display
│   │   └── ReadingHistory.tsx   # Past readings browser
│   ├── journal/
│   │   ├── JournalEntry.tsx     # Entry creation
│   │   ├── JournalList.tsx      # Browse entries
│   │   └── MoodSelector.tsx     # Mood picker
│   ├── layout/
│   │   ├── Navigation.tsx
│   │   ├── Sidebar.tsx
│   │   └── PageTransition.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       └── Toast.tsx
├── data/
│   ├── tarotCards.ts            # Full 78-card dataset with meanings
│   ├── spreads.ts               # Spread configurations
│   └── prompts.ts               # AI prompt templates
├── hooks/
│   ├── useReading.ts            # Reading flow logic
│   ├── useContext.ts            # Context building for AI
│   └── useDatabase.ts           # IndexedDB operations
├── stores/
│   ├── userStore.ts             # User preferences
│   ├── readingStore.ts          # Current reading state
│   └── journalStore.ts          # Journal management
├── services/
│   ├── gemini.ts                # Gemini API integration
│   └── database.ts              # Dexie.js setup
├── pages/
│   ├── Home.tsx                 # Dashboard with daily card, recent activity
│   ├── Reading.tsx              # Full reading experience
│   ├── Journal.tsx              # Journal management
│   ├── History.tsx              # Past readings
│   └── Settings.tsx             # User preferences
└── styles/
    ├── globals.css              # CSS variables, base styles
    ├── animations.css           # Keyframes for card effects
    └── components/              # Component-specific styles
```

---

## Complete Tarot Card Data

### Major Arcana (22 Cards)

| # | Card | Upright Keywords | Reversed Keywords |
|---|------|-----------------|-------------------|
| 0 | The Fool | new beginnings, innocence, spontaneity, free spirit | recklessness, fear of change, holding back |
| 1 | The Magician | manifestation, willpower, creation, resourcefulness | manipulation, untapped potential, trickery |
| 2 | The High Priestess | intuition, mystery, inner knowledge, the subconscious | secrets, disconnection from intuition, withdrawal |
| 3 | The Empress | fertility, abundance, nurturing, nature, sensuality | creative block, dependence, emptiness |
| 4 | The Emperor | authority, structure, stability, fatherhood | tyranny, rigidity, lack of discipline |
| 5 | The Hierophant | tradition, conformity, spiritual wisdom, institutions | rebellion, subversion, unconventional approaches |
| 6 | The Lovers | love, harmony, relationships, choices, alignment | imbalance, misalignment, disharmony |
| 7 | The Chariot | willpower, determination, success, control | lack of direction, aggression, obstacles |
| 8 | Strength | courage, patience, inner strength, compassion | self-doubt, weakness, insecurity |
| 9 | The Hermit | soul-searching, introspection, solitude, guidance | isolation, loneliness, withdrawal |
| 10 | Wheel of Fortune | change, cycles, fate, destiny, turning points | bad luck, resistance to change, lack of control |
| 11 | Justice | fairness, truth, cause and effect, law | dishonesty, unfairness, lack of accountability |
| 12 | The Hanged Man | surrender, letting go, new perspective, sacrifice | stalling, resistance, indecision |
| 13 | Death | endings, transformation, transition, letting go | resistance to change, fear of endings, stagnation |
| 14 | Temperance | balance, moderation, patience, purpose | imbalance, excess, lack of long-term vision |
| 15 | The Devil | shadow self, attachment, addiction, materialism | breaking free, liberation, reclaiming power |
| 16 | The Tower | sudden change, upheaval, revelation, awakening | fear of change, avoiding disaster, delaying inevitable |
| 17 | The Star | hope, faith, renewal, serenity, inspiration | despair, lack of faith, disconnection |
| 18 | The Moon | illusion, fear, anxiety, subconscious, intuition | release of fear, repressed emotions, clarity |
| 19 | The Sun | joy, success, vitality, positivity, celebration | inner child blocked, overly optimistic, temporary setbacks |
| 20 | Judgement | reflection, reckoning, awakening, rebirth | self-doubt, refusal to learn, harsh self-judgment |
| 21 | The World | completion, accomplishment, travel, harmony | incompletion, lack of closure, shortcuts |

### Minor Arcana - Wands (Fire/Passion/Creativity)

| Card | Upright | Reversed |
|------|---------|----------|
| Ace | inspiration, new opportunities, creative spark | delays, lack of motivation, missed opportunity |
| Two | planning, future exploration, making decisions | fear of unknown, poor planning, lack of direction |
| Three | expansion, foresight, overseas opportunities | obstacles, delays, frustration |
| Four | celebration, harmony, homecoming, community | lack of support, instability, feeling unwelcome |
| Five | conflict, competition, tension, diversity | avoiding conflict, respecting differences, agreement |
| Six | victory, success, public recognition, progress | failure, lack of recognition, ego |
| Seven | challenge, perseverance, defensive, maintaining control | overwhelmed, giving up, exhaustion |
| Eight | speed, movement, quick progress, air travel | delays, frustration, resisting change |
| Nine | resilience, persistence, test of faith, boundaries | exhaustion, giving up, overwhelmed |
| Ten | burden, responsibility, hard work, stress | doing it all, delegation, release |
| Page | enthusiasm, exploration, discovery, free spirit | setbacks, lack of direction, procrastination |
| Knight | energy, passion, adventure, impulsiveness | haste, scattered energy, delays |
| Queen | courage, confidence, independence, determination | self-doubt, jealousy, insecurity |
| King | leadership, vision, entrepreneur, honor | impulsiveness, haste, ruthless |

### Minor Arcana - Cups (Water/Emotions/Relationships)

| Card | Upright | Reversed |
|------|---------|----------|
| Ace | new love, compassion, creativity, emotional opening | blocked emotions, emptiness, emotional loss |
| Two | unified love, partnership, attraction, relationships | imbalance, broken communication, tension |
| Three | celebration, friendship, creativity, community | overindulgence, gossip, isolation |
| Four | apathy, contemplation, disconnection, meditation | sudden awareness, choosing happiness, acceptance |
| Five | loss, grief, disappointment, regret | acceptance, moving on, finding peace |
| Six | nostalgia, happy memories, reunion, innocence | stuck in the past, naivety, unrealistic |
| Seven | choices, fantasy, illusion, wishful thinking | alignment, personal values, overwhelmed by choices |
| Eight | walking away, disillusionment, leaving behind | avoidance, fear of change, stagnation |
| Nine | wishes fulfilled, satisfaction, emotional fulfillment | dissatisfaction, greed, materialism |
| Ten | harmony, marriage, alignment, family happiness | misaligned values, broken home, domestic issues |
| Page | creative opportunity, curiosity, new intuition | emotional immaturity, insecurity, disappointment |
| Knight | romance, charm, imagination, following the heart | moodiness, disappointment, unrealistic expectations |
| Queen | compassion, calm, comfort, nurturing | emotional insecurity, co-dependency, martyrdom |
| King | emotional balance, diplomacy, compassion, generosity | emotional manipulation, moodiness, coldness |

### Minor Arcana - Swords (Air/Intellect/Conflict)

| Card | Upright | Reversed |
|------|---------|----------|
| Ace | breakthrough, mental clarity, success, new ideas | confusion, chaos, lack of clarity |
| Two | difficult decisions, stalemate, denial, hidden information | indecision, confusion, information overload |
| Three | heartbreak, sorrow, grief, separation, rejection | recovery, forgiveness, moving on |
| Four | rest, restoration, contemplation, recuperation | restlessness, burnout, lack of progress |
| Five | conflict, disagreements, tension, winning at all costs | reconciliation, making amends, past resentment |
| Six | transition, leaving behind, moving forward, travel | unfinished business, resistance to change, stagnation |
| Seven | deception, strategy, sneakiness, getting away with something | imposter syndrome, coming clean, self-deception |
| Eight | restriction, imprisonment, victim mentality, powerlessness | self-limiting beliefs, freedom, release |
| Nine | anxiety, worry, fear, nightmares, despair | release of worry, inner calm, recovery |
| Ten | painful endings, deep wounds, betrayal, hitting bottom | recovery, regeneration, fear of ruin |
| Page | curiosity, new ideas, thirst for knowledge, communication | all talk no action, haste, scattered thoughts |
| Knight | ambitious, action-oriented, fast-thinking, driven | impatient, impulsive, burn-out |
| Queen | independent, fair judgement, clear thinking, direct | overly emotional, easily influenced, cold |
| King | mental clarity, authority, truth, intellectual | manipulation, cruelty, oppression of others |

### Minor Arcana - Pentacles (Earth/Material/Practical)

| Card | Upright | Reversed |
|------|---------|----------|
| Ace | new financial opportunity, manifestation, abundance | missed opportunity, scarcity mindset, instability |
| Two | balance, adaptability, time management, prioritization | imbalance, overwhelm, disorganization |
| Three | teamwork, collaboration, learning, implementation | lack of teamwork, disregard for skills, isolation |
| Four | security, conservation, control, stability | greed, materialism, fear of loss |
| Five | financial loss, poverty, isolation, worry, insecurity | recovery from loss, spiritual poverty, hope |
| Six | giving, receiving, generosity, sharing wealth | selfishness, debt, one-sided generosity |
| Seven | patience, long-term view, sustainable results, perseverance | impatience, lack of reward, frustration |
| Eight | skill development, apprenticeship, repetitive tasks, mastery | perfectionism, lack of motivation, no ambition |
| Nine | abundance, luxury, self-sufficiency, financial security | hustle culture, materialism, superficial success |
| Ten | wealth, inheritance, family, long-term success, legacy | financial failure, family disputes, instability |
| Page | manifestation, new opportunity, skill development | lack of progress, procrastination, missed chances |
| Knight | efficiency, hard work, methodical, routine | boredom, feeling stuck, perfectionism, workaholic |
| Queen | practicality, nurturing, homebody, financial security | self-care neglect, work-home imbalance, jealousy |
| King | abundance, security, control, discipline, leadership | greed, materialism, indulgence, financial instability |

---

## Spread Configurations

```typescript
export const SPREADS = {
  daily: {
    name: 'Daily Draw',
    description: 'A single card to guide your day',
    cardCount: 1,
    positions: [
      { id: 1, name: 'Todays Guidance', description: 'The energy or lesson for today' }
    ]
  },
  
  pastPresentFuture: {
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
```

---

## Psychological Engagement Features

### 1. Habit Formation

- **Daily Card Notification**: Optional reminder at user-set time
- **Streak Tracking**: Visual counter for consecutive days of use
- **Gentle Re-engagement**: After 3+ days away, warm "Welcome back" without guilt

### 2. Pattern Recognition

- **Theme Detection**: AI identifies recurring themes across readings/journals
- **Monthly Insights**: "This month, The Tower appeared 3 times. Consider what old structures are being challenged."
- **Mood Correlation**: Track patterns between journaled moods and card themes

### 3. Meaningful Progression

- **Cards Met**: Track which cards have appeared for the user
- **Personal Card Stats**: "The High Priestess tends to appear when you journal about intuition"
- **Reading Milestones**: Quiet celebration at 10, 50, 100 readings

### 4. Reflection Anchors

- **Post-Reading Prompts**: AI generates specific reflection question based on reading
- **Journal Suggestions**: "Based on today's reading, you might explore: How do I feel about..."
- **Revisit Feature**: Return to past readings with current perspective

---

## Implementation Priorities

### Phase 1: Core MVP

1. ✅ Project setup (Vite + React + TypeScript)
2. ✅ Design system implementation (colors, typography, base components)
3. ✅ Tarot card data structure with all 78 cards
4. ✅ IndexedDB setup with Dexie.js
5. ✅ Basic reading flow (select spread → shuffle → draw → display)
6. ✅ Gemini API integration for interpretations
7. ✅ Save readings to local storage

### Phase 2: Context System

1. Journal entry creation and storage
2. Context builder that aggregates user data for AI
3. Enhanced AI prompts that incorporate user context
4. Reading history browser

### Phase 3: Polish & Engagement

1. Card imagery integration (3 deck styles)
2. Advanced animations (shuffle, flip, reveal)
3. Streak tracking and daily reminders
4. Theme detection and insights
5. Settings and preferences

---

## Key Non-Negotiables

1. **No Generic Readings**: Every interpretation must feel personal. If it could apply to anyone, it's wrong.

2. **Natural Voice**: The AI speaks like a wise friend, not a fortune cookie. No "the cards indicate" or "the universe is telling you."

3. **Respectful of the Practice**: Reversals are invitations, not punishments. Death means transformation, not doom. Honor the tradition.

4. **Privacy First**: All data stored locally. No tracking. No selling insights. This is a sacred space.

5. **Performance**: Card animations must be butter-smooth. No jank. 60fps or bust.

6. **Accessibility**: Full keyboard navigation. Screen reader support. Color contrast compliance.

---

## Example AI-Generated Reading

**Context**: User has journaled twice this week about feeling stuck at their job and unsure whether to pursue a creative side project. They asked "Should I take the leap?" and drew a 3-card Past-Present-Future spread:

- Past: The Hermit
- Present: Five of Pentacles (Reversed)
- Future: The Star

**AI Response**:

> That pull toward something of your own that you've been sitting with—it hasn't been quiet, has it? The Hermit in your past position speaks to this season of internal questioning you've been in. You've been doing the deep work, even when it felt like you were just... treading water at your desk.
>
> The Five of Pentacles shows up reversed in your present, and honestly? This feels significant given what you've shared about feeling stuck. The traditional reading of this card upright is scarcity, being left out in the cold. Reversed, though, it's the beginning of recovery—finding the door you didn't realize was there. You might still feel the cold, but something is shifting. The worst of the financial fear or the "what if I fail" spiral? It may be loosening its grip.
>
> And then The Star. In your future position, this isn't a guarantee—tarot doesn't do guarantees—but it's a signpost. Hope. Renewal. The kind of quiet confidence that comes after you've walked through something hard.
>
> Here's what I'd sit with: that creative project isn't asking you to have everything figured out. The Star follows The Tower in the Major Arcana for a reason—sometimes we find our clarity *after* the leap, not before. What would it look like to take one small step this week that honors that creative pull, without needing to burn anything down?

---

## Getting Started Command

```bash
# Initialize the project
npm create vite@latest mystic-mirror -- --template react-ts
cd mystic-mirror

# Install dependencies
npm install zustand framer-motion dexie @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tooltip @radix-ui/react-select lucide-react

# Install dev dependencies
npm install -D @types/node

# Start development
npm run dev
```

---

*This document serves as the complete specification for building Mystic Mirror. Follow the BMAD methodology: Plan thoroughly, architect with intention, implement with precision.*
