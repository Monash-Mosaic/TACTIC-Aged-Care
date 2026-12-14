<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project rules

Keep changes small, match existing patterns, and prefer reuse over new abstractions.

## Structure

- `src/app` — routes and layouts only
- `src/components/ui` — shared primitives (button, logo)
- `src/components/layout` — header, footer, shell
- `src/components/sections` — page sections
- `src/lib` — helpers, site copy, registries
- `src/types` — shared types
- `tests/` — mirror `src/` paths (`tests/components/...`, `tests/lib/...`)

Put reusable UI in `ui` or `layout`. Put page-specific blocks in `sections`. Keep pages thin: compose sections, do not inline large markup.

## Components

- One component per file. Export named components.
- Use `@/` imports.
- Shared copy and links live in `src/lib/site.ts`, not hard-coded in JSX.
- Use `cn` from `@/lib/cn` when merging class names.

## ASCII art

- Store files in `public/ascii_files/` as `.txt`.
- Register every new file in `src/lib/ascii.ts` (build-time import — never fetch at runtime).
- Render only via `AsciiRendering` from `@/components/ascii-rendering`.
- Pass `fileName` with the `.txt` extension (e.g. `portrait-02.txt`) and a useful `alt`.
- Size the parent frame; the component fits the art inside it. Do not paste ASCII into JSX.

## Testing

- Add or update a Jest test next to every component or lib change.
- Tests live under `tests/` and mirror the source path.
- Use Testing Library. Prefer behavior and accessibility queries over implementation details.
- Run `npm test` before finishing.

## Style and quality

- Biome for lint/format (`npm run lint`). Do not fight existing formatting.
- Prefer Server Components. Add `"use client"` only when needed.
- No drive-by refactors or unrelated file edits.
