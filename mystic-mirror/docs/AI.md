# Mystic Mirror – AI Notes (Phase 0)

## Prompt Reference
- Base spec in `../BMAD_TAROT_APP_PROMPT.md` (Gemini template, tone, card data).
- Interpretation guidelines: personal voice, weave context, 200–400 words, compassionate handling of reversals.

## Integration Notes
- Env: `VITE_GEMINI_API_KEY` loaded via `import.meta.env`.
- Service to live in `src/services/gemini.ts` (Phase 4).
- Context builder supplies: last 5 journal entries (moods/tags), last 3 readings, current question.
- Reflection prompts implemented via `generateReflectionPrompt` in `src/services/gemini.ts`.

## Follow-ups
- Add prompt variants for “tell me more about [card]” and reflection prompts during implementation.

