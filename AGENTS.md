# Agent Guide

## Project Overview

Personal portfolio site built with:

- **Framework**: TanStack Start / TanStack Router (file-based routing)
- **UI**: React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Radix UI
- **Build**: Vite 8, `@tanstack/react-start/plugin/vite`
- **Package manager**: npm (uses `package-lock.json`)

## Common Commands

```bash
npm run dev          # Start dev server on port 3000
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # ESLint
npm run format       # Prettier + ESLint --fix
npm run check        # Prettier check
npm test             # Vitest (currently no test files)
```

## Project Structure

```
src/
  components/        # React components
    app/             # Root app shell (theme provider + navigation)
    navigation/      # Fixed top navigation
    theme-provider/  # Dark/light theme provider
    ui/              # shadcn/ui primitive components
  lib/               # Shared utilities (e.g. `utils.ts`)
  routes/            # TanStack file-based routes
    __root.tsx       # Root route shell
    index.tsx        # Home page
    about.tsx        # About page
  router.tsx         # Router setup
  routeTree.gen.ts   # Generated route tree (do not hand-edit)
  styles.css         # Global styles + Tailwind theme
```

## Conventions

- **Path aliases**:
  - `#/` → `src/` (project import alias)
  - `@/` → `src/` (Vite alias)
  - Prefer `#/` for internal imports to match existing code.
- **Components**: Use function components. Props types are declared inline (`type FooProps = ...`).
- **Styling**: Tailwind utility classes. Custom theme tokens are in `src/styles.css`.
- **Icons**: Use `lucide-react`.
- **UI primitives**: Extend/use components from `src/components/ui/` before inventing new ones.

## Routing

Routes are file-based. Add new pages under `src/routes/` and run:

```bash
npm run generate-routes
```

or let the dev server regenerate `routeTree.gen.ts` automatically.

## Navigation

The navbar is a fixed header inside `src/components/app/app.tsx`. It is `h-14` and rendered above page content with `z-50`. Page content is offset with `pt-14` in the app shell so it does not slide under the navbar.

## Lint / Type Notes

- ESLint enforces top-level `type` imports (`import type { Foo } from ...`) over inline `type` specifiers.
- Several pre-existing lint warnings/errors remain in untouched files (`theme-provider.tsx`, `button.tsx`, `utils.ts`, `vite.config.ts`). Prefer fixing lint issues in files you touch rather than broad cleanups.
- There are currently no test files; `npm test` exits with code 1 because Vitest finds nothing to run.

## Rules of Thumb

- Make minimal, scoped changes.
- Match surrounding code style and existing shadcn/ui patterns.
- Verify with `npm run build` after changes.
- Do not run git mutations (commit/push/rebase) unless explicitly asked.
