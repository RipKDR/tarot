# Mystic Mirror – QA

## Automated
- `npm run build` (tsc + vite) — passing (Dec 10, 2025).

## Manual Smoke (happy path)
- Home loads with streak/stats and engagement panel.
- Reading: set intention, choose spread/deck, shuffle/draw, interpret with Gemini (requires `VITE_GEMINI_API_KEY`), see reflection prompt, save reading.
- History shows saved reading with cards; Journal CTA opens journaling.
- Journal: add note with mood/tags and optional linked reading; entry appears in list.
- Settings: update display name/deck/reminder time; changes persist.

## Notes
- Gemini calls require a valid API key; offline runs will show the missing-key error.
- Data persists locally via IndexedDB (Dexie); clear site data to reset.

