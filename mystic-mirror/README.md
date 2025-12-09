# Mystic Mirror

Local-first tarot companion that remembers your context (journals, recent readings) and uses Gemini for personalized interpretations.

## Stack
- Vite + React + TypeScript
- Zustand state, Dexie (IndexedDB), Framer Motion
- Radix UI for accessible primitives

## Setup
1) Install deps: `npm install`
2) Copy `env.local.example` to `.env.local` and set `VITE_GEMINI_API_KEY`
3) Run dev server: `npm run dev`
4) Build: `npm run build`

## Features
- Reading flow: intention input, deck + spread selection, shuffle/draw, Framer card reveal, Gemini interpretation + reflection prompt, save reading to IndexedDB.
- Context-aware AI: pulls last 5 journal entries (moods/tags) and last 3 readings into the prompt.
- Journaling: moods, tags, and optional link back to a specific reading.
- Engagement: streaks/stats, last reading/journal recap, quick actions.
- Settings: display name, preferred deck, optional daily reminder time.

## Structure
- `src/data/` tarot cards (78), spreads, decks, prompt templates
- `src/stores/` zustand stores for user, reading, journal
- `src/hooks/` reading flow, context builder, db init
- `src/services/` Dexie setup, Gemini client
- `src/components/` UI primitives, reading/journal/deck views
- `src/pages/` Home, Reading, Journal, History, Settings

## Notes
- Privacy-first: data stays in IndexedDB; only Gemini calls use the API key you provide.
- Animations favor GPU-friendly transforms; prefers reduced motion is respected by browser settings.
- Build verification: `npm run build` (tsc + vite) currently passes.
