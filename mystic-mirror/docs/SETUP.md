# Mystic Mirror – Setup (Phase 0)

## Prerequisites
- Node v25.2.1, npm 11.6.4 (verified).
- Package manager: npm (lockfile present).

## Install & Scripts
- Install: `npm install`
- Scripts: `npm run dev` | `npm run build` | `npm run lint` | `npm run preview`

## Environment
- Copy `env.local.example` to `.env.local` and set `VITE_GEMINI_API_KEY`.
- Vite access: `import.meta.env.VITE_GEMINI_API_KEY`.
- Do not commit secrets.

## Editor Extensions (recommended)
- ESLint, Prettier (format-on-save), React/TS IntelliSense, Radix UI snippets helpful.

## MCP / Assistive Tools
- Filesystem + search/codebase MCP for quick lookups.
- Web/HTTP MCP to reference Gemini/Vite docs.
- Secrets MCP (if available) to hold `VITE_GEMINI_API_KEY` instead of plaintext.
- Usage examples (Cursor):
  - Read: `read_file path/to/file`
  - Search: `codebase_search "question" ["dir/"]`

## Notes
- Git status currently shows untracked scaffold; no commits yet.
- Node modules present; no additional global installs needed.
- Build verified: `npm run build` (tsc + vite) passing.

