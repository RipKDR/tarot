# Mystic Mirror – Decisions (Phase 0)

## Stack & Tooling
- Vite + React + TypeScript; bundler mode with strict TS.
- Package manager: npm.
- Linting: ESLint config present; formatter via Prettier (recommended).

## Environment & Secrets
- Frontend-only; Dexie planned for persistence.
- Env key: `VITE_GEMINI_API_KEY` in `.env.local` (copied from `env.local.example`); never committed.

## Constraints & Non-Negotiables
- Personal, context-aware readings; no generic responses.
- Privacy: local storage only; no tracking.
- Performance: target 60fps animations, GPU-friendly motion.
- Accessibility: keyboard navigation, contrast, aria labels, Radix defaults.

## Risk Checklist
- [ ] Performance budgets defined and monitored.
- [ ] Accessibility verified (keyboard/focus/contrast).
- [ ] Privacy respected (no unintended network calls for user data).
- [ ] Env secrets kept out of VCS.

