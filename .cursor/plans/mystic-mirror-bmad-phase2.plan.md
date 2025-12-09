---
name: mystic-mirror-bmad-phase2
overview: Phase 2 BMAD plan to deepen context intelligence, resilience, and engagement.
todos:
  - id: ai-quality
    content: Tighten Gemini prompt/streaming, guard rails, cancellation UX
    status: pending
  - id: context-insights
    content: Theme detection from journals/readings and richer context builder
    status: pending
  - id: engagement-reengage
    content: Daily card/reminders, streak persistence, and revisit entrypoints
    status: pending
  - id: data-safety
    content: Dexie migrations/backups, schema validation, and conflict handling
    status: pending
  - id: perf-ux
    content: Perf/a11y audit, skeletons, error boundaries, and offline states
    status: pending
  - id: qa-automation
    content: Tests for stores/hooks/services plus manual QA refresh
    status: pending
---

# Phase 2 BMAD Plan — Context Depth, Reliability, Engagement

## Brief (Objectives & Success)

- Elevate personalization: detect recurring themes across journals/readings and feed them into Gemini for more specific guidance.
- Strengthen resilience: graceful offline/slow-network handling, error boundaries, Dexie migrations/backups, and prompt cancellation UX.
- Boost engagement: daily card/reminder flow, streak surfacing, and lightweight revisit/insight entrypoints without feeling pushy.
- Success: AI outputs reference detected themes naturally, app remains smooth/offline-friendly, and users have gentle re-engagement hooks with privacy intact.

## Map (Scope, Inputs, Constraints)

- Inputs: existing Dexie schema, Zustand stores, context builder, Gemini prompt, streak/stats scaffolding, design system, and engagement surfaces.
- Constraints: keep data local/private; avoid brittle migrations; maintain 60fps animations; no secrets in repo—`VITE_GEMINI_API_KEY` only in `.env.local`.
- Targets: contextual AI that mentions user-specific patterns, <200ms perceived UI response for loading states (skeletons), clear recovery for failures/abortions.

## Architect (Decisions & Shapes)

- Context intelligence: add theme extraction pipeline (lightweight keyword/topic aggregation) from journals/readings; cache recent context slices; include last N moods/tags and detected themes in Gemini payload with token budgeting.
- AI UX: streaming-friendly Gemini client with cancel/abort, retry with backoff, and guard rails for empty/short contexts; surface "why this" snippets citing themes.
- Engagement: daily card + reminder time stored in Dexie/user store; streak persistence derived from readings/journals; home/History surfaces for "revisit" and "insights" chips.
- Data safety: Dexie version bump with migration helpers, schema validation on load, optional export/import JSON backup; conflict-safe writes with timestamps.
- Perf/a11y: skeletons/placeholders for reading/interp/journal lists, lazy-load heavy assets, reduce layout thrash; expand a11y labels for cards/spreads and focus traps in dialogs.
- QA: add unit tests for stores/hooks/services (Gemini client, context builder), smoke tests for key flows; refresh docs/QA checklist with new flows.

## Deliver (Execution Steps)

1) AI quality & UX — tighten prompt template for theme injection, add streaming + cancel/retry states in interpretation UI, and guard against empty context. — `ai-quality`
2) Context insights — build theme detector (tags/moods/keywords), cache recent context slices, and feed them into `useContext` + Gemini payload with size limits. — `context-insights`
3) Engagement — implement daily card/reminder scheduling prefs, streak persistence, and home/History revisit/insight chips; ensure muted, opt-in defaults. — `engagement-reengage`
4) Data safety — Dexie version/migrations with validation; add export/import backup; handle write conflicts and surface errors non-blockingly. — `data-safety`
5) Perf & UX — skeletons/loading states, error boundaries, offline/slow network banners, animation tuning, and a11y labeling for spreads/cards/dialogs. — `perf-ux`
6) QA & docs — add tests for stores/hooks/services and update `docs/QA.md` + README notes for new flows; capture manual checks. — `qa-automation`
