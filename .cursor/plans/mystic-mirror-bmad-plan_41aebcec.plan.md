---
name: mystic-mirror-bmad-plan
overview: Phase 0/1 complete; Phase 2 focuses on context, insights, and resilience.
todos:
  - id: repo-audit
    content: Verify repo scaffold, package.json/tsconfig, and git status
    status: completed
  - id: deps-check
    content: Confirm Node/npm versions and ensure npm install is logged
    status: completed
    dependencies:
      - repo-audit
  - id: env-template
    content: Add `.env.local.example` with VITE_GEMINI_API_KEY instructions
    status: completed
    dependencies:
      - deps-check
  - id: mcp-tooling
    content: Document/enable MCP servers and editor extensions for Vite/React
    status: completed
    dependencies:
      - repo-audit
  - id: docs-stubs
    content: Create docs/SETUP, DECISIONS, AI, QUESTIONS checklists
    status: completed
    dependencies:
      - env-template
      - mcp-tooling
  - id: risk-checklist
    content: Add perf/a11y/privacy risk checklist to DECISIONS
    status: completed
    dependencies:
      - docs-stubs
  - id: build-notes
    content: Note npm run build expectation (no run) and wrap Phase 0
    status: completed
    dependencies:
      - risk-checklist
  - id: design-system-foundation
    content: Implement design system (palette, typography, layout shell, Radix base)
    status: completed
    dependencies:
      - build-notes
  - id: tarot-data-dexie
    content: Load tarot deck data/spreads and Dexie stores for profile/journal/readings
    status: completed
    dependencies:
      - design-system-foundation
  - id: state-management
    content: Build Zustand stores/selectors for readings, journal, user context, UI
    status: completed
    dependencies:
      - tarot-data-dexie
  - id: reading-flow-ui
    content: Implement intention input, spread select, shuffle/draw/reveal flows with Framer
    status: completed
    dependencies:
      - state-management
  - id: ai-gemini
    content: Wire Gemini prompt template, context builder, and response handling
    status: completed
    dependencies:
      - reading-flow-ui
  - id: journaling
    content: Journal UI with tags/moods linked to readings, persisted via Dexie
    status: completed
    dependencies:
      - ai-gemini
  - id: engagement
    content: Streaks/stats/reminders surfaces and revisit entrypoints
    status: completed
    dependencies:
      - journaling
  - id: polish-a11y
    content: Accessibility, perf, animation tuning, skeleton/empty states
    status: completed
    dependencies:
      - engagement
  - id: qa-release
    content: Tests (unit/smoke), manual QA checklist, README/docs updates
    status: completed
    dependencies:
      - polish-a11y
  - id: context-builder-v2
    content: Deepen context builder with recency weighting, redaction, fallbacks
    status: pending
    dependencies:
      - qa-release
  - id: history-journal-upgrade
    content: Filters, linking, and revisit loops across readings and journals
    status: pending
    dependencies:
      - context-builder-v2
  - id: data-safety
    content: Export/import/wipe flows plus Dexie schema versioning tests
    status: pending
    dependencies:
      - qa-release
  - id: ai-resilience
    content: Gemini request guardrails (timeouts, retries, streaming UX)
    status: pending
    dependencies:
      - qa-release
  - id: insights-engagement
    content: Theme detection, streak surfacing, and gentle daily prompts
    status: pending
    dependencies:
      - history-journal-upgrade
---

# Phase 0 BMAD Plan — Discovery & Preparation

## Brief (Objectives & Success)

- Confirm scope, constraints, and tooling from `BMAD_TAROT_APP_PROMPT.md` before build starts.
- Set up local dev environment, extensions, and MCP integrations for rapid assistive workflows.
- Create lightweight docs capturing decisions, env setup, and open questions.
- Success: environment ready, key knowledge captured, risks identified, and AI/MCP utilities configured without altering app code.

## Map (Scope, Inputs, Constraints)

- Activities: repo audit, dependency check, Vite/TS baseline verification, env key strategy, extension/MCP enablement, documentation stubs.
- Inputs: project brief, design system, Gemini API key location, OS (Win10), shell (PowerShell), existing Vite scaffold under `mystic-mirror/`.
- Constraints: no code changes yet; privacy (store key in `.env.local` with `VITE_GEMINI_API_KEY`); avoid destructive git actions; keep docs in project root or `.cursor/`.

## Architect (Decisions & Shapes)

- Environment: verify Node/npm versions; ensure `npm install` complete; decide on package manager (npm per prompt).
- Tooling: recommend VS Code/Cursor extensions (ESLint, Prettier, Radix/React typings). Enable MCP servers useful for this project (filesystem, search, web/http). Identify any required extra MCP (e.g., secrets manager if available).
- Documentation: create `docs/` or `NOTES.md` capturing setup, decisions, risks, and open questions; optionally `docs/architecture.md` and `docs/ai-prompts.md` stubs.
- Env: `.env.local` template with `VITE_GEMINI_API_KEY=` (no secret committed); note Dexie is client-only so no backend env needed.

## Deliver (Execution Steps)

1) Verify project scaffold: confirm `mystic-mirror/` structure, `package.json`, `tsconfig`, Vite config present; note current git status.
2) Validate Node/npm versions and install deps if not already done; record commands in docs.
3) Set up `.env.local.example` with `VITE_GEMINI_API_KEY=`; document loading via `import.meta.env`.
4) Enable recommended extensions and MCP integrations (filesystem, search/codebase, web-fetch for docs, optional secrets if available); note how to invoke them.
5) Create prep docs: `docs/SETUP.md` (env, scripts), `docs/DECISIONS.md` (stack choices, constraints), `docs/AI.md` (Gemini prompt reference link), `docs/QUESTIONS.md` (open items). Keep concise checklists.
6) Quick risk checklist: performance targets (60fps animations), accessibility, privacy/no tracking; add to `DECISIONS.md`.
7) Sanity run: `npm run build` dry expectation documented (no need to execute yet in plan mode).

## Notes on MCP Integrations

- Ensure `filesystem` MCP for quick reads/writes; `search`/`codebase_search` MCP for semantic lookup; `web`/`http` MCP for referencing external docs (Gemini/Vite). If available, configure `secrets` MCP to hold `VITE_GEMINI_API_KEY` securely instead of plaintext.
- Add brief usage examples in `docs/SETUP.md` for invoking MCP within Cursor (read/search commands).

# Phase 1 BMAD Plan — Foundation & Core Experience

## Brief (Objectives & Success)

- Build the design system and layout shell using the provided palette, typography, Radix primitives, and baseline Framer Motion choreography.
- Seed tarot deck data and spreads, wire Dexie stores for profile, journal, readings, and deck preferences.
- Stand up Zustand state slices and the full reading/journaling flow with Gemini-powered interpretations.
- Success: a user can set an intention, select a spread, shuffle/draw/reveal cards, receive a contextual AI reading, save it, and add a linked journal entry; state persists offline.

## Map (Scope, Inputs, Constraints)

- Activities: tokens/theme, fonts, layout shell; deck + spreads import; Dexie schema; Zustand slices/selectors; reading flow (intention, deck/spread pick, shuffle/draw/reveal, interpretation, save); AI prompt + context builder; journaling UI; engagement (streaks/stats/reminders); polish/a11y/perf.
- Inputs: design system values in prompt (palette, typography, micro-interactions), spreads table, TarotCard interface, Gemini prompt template, Dexie/IndexedDB, Framer Motion, Radix UI.
- Constraints: offline-first Dexie, keep `VITE_GEMINI_API_KEY` in `.env.local`, aim for 60fps animations, accessible semantics, avoid shipping secrets.

## Architect (Decisions & Shapes)

- Design system: central CSS variables from the palette; import Inter and Cormorant; base layout with app shell; Radix theme tokens; motion presets for hover, shuffle, reveal, and page transitions.
- Data: tarot dataset (78 cards) + spreads list as constants; Dexie tables for `userProfile`, `journalEntries` (tags, mood, linkedReadingId), `savedReadings` (cards, spreadType, question/intention, interpretation, deckUsed), and `deckSettings`.
- State: Zustand slices for `ui` (modals/theme/loading), `reading` (selected spread, deck, drawn cards, interpretation), `journal` (entries, filters), `profile` (name/preferences). Add selectors for context summaries.
- Reading flow UX: intention input, deck selector, spread chooser, shuffle animation, draw/reveal, interpretation view with "tell me more" follow-up, save reading + CTA to journal.
- AI: Gemini client using env key; context builder pulls last 5 journal entries, last 3 readings, current intention/question, and tags to fill the provided prompt template; handle loading/error/abort states.
- Journaling: entry composer with tag chips, mood select, optional link to reading; persists via Dexie and feeds context builder.
- Engagement: streaks/stats derived from saved readings + journal recency; lightweight reminders/revisit entrypoints; surface in sidebar/home.

## Deliver (Execution Steps)

1) Design system foundation (tokens, fonts, layout shell, Radix base, motion presets). — `design-system-foundation`
2) Tarot data + spreads + Dexie schema/tables seeded. — `tarot-data-dexie`
3) Zustand slices/selectors with persistence wiring. — `state-management`
4) Reading flow UI (intention → spread/deck → shuffle/draw/reveal → interpretation/save). — `reading-flow-ui`
5) Gemini client + prompt template + context builder + error/loading UX. — `ai-gemini`
6) Journaling UI with tags/moods and reading linkage, persisted. — `journaling`
7) Engagement surfaces (streaks/stats/reminders/revisit). — `engagement`
8) Polish: a11y, perf/animation tuning, skeleton/empty states. — `polish-a11y`
9) QA: unit/smoke tests, manual checklist, README/docs updates. — `qa-release`

# Phase 2 BMAD Plan — Context System & Insights

## Brief (Objectives & Success)

- Deepen personalization by enriching the context builder with recency weighting, theme hints, and safe fallbacks when data is sparse.
- Make reading history and journal browsing more actionable via filters, linking, and revisit prompts.
- Add data safety controls: export/import, wipe/reset, and Dexie schema versioning for future migrations.
- Harden AI flows with rate limits, retries, streaming UI, and redaction of sensitive snippets before sending to Gemini.
- Success: interpretations consistently reference meaningful user context; users can manage their data safely; AI calls are resilient; engagement signals surface gently without nagging.

## Map (Scope, Inputs, Constraints)

- Activities: context aggregation upgrade, journaling/history UX improvements, insights/streak surfacing, data control flows, Gemini resilience/limits, supporting tests.
- Inputs: existing `useContextBlock`, Dexie tables, Gemini prompt template, store schemas, UI shell, `ReadingHistory`/`JournalList` components.
- Constraints: offline-first; no cloud sync unless explicitly enabled; maintain performance (no jank); keep `VITE_GEMINI_API_KEY` in env; preserve accessibility and privacy (no external logging of user content).

## Architect (Decisions & Shapes)

- Context builder: recency-weighted selection, dedupe overlapping themes, truncate and redact sensitive text, include spread/question metadata, and return structured blocks for Gemini.
- Data safety: Dexie version bump with migration guards; JSON export/import flows; "reset data" path with confirmation; ensure journal/reading links stay intact post-import.
- UX: filters by tag/mood/date; quick navigation between readings and linked journals; revisit CTA on history cards; streak and theme chips on home/engagement surfaces.
- AI resilience: central request helper with timeout/cancel/backoff; streaming UI with partial responses; fallback copy when Gemini unavailable; token budget guardrails.
- Testing: unit tests for context builder selection/truncation; integration smoke for export/import/wipe flows; regression checks for reading/journal linking.

## Deliver (Execution Steps)

1) Context builder v2: weighted selection, truncation/redaction, structured context string, unit tests. — `context-builder-v2`
2) History + journal upgrades: filters, link navigation, revisit prompts, empty/skeleton states. — `history-journal-upgrade`
3) Data safety: Dexie version/migration, export/import/wipe flows with confirmations and documentation touchpoints. — `data-safety`
4) AI resilience: request helper with timeout/backoff, streaming UI states, offline/failed-request fallbacks. — `ai-resilience`
5) Insights & engagement: surface streaks/theme hints and optional daily prompt nudges; ensure toggles in settings. — `insights-engagement`