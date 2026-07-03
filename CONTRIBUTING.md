# Contributing to scroll-timeline-react

Thank you for your interest in contributing! This guide will help you get up and running quickly.

---

## 📋 Table of Contents

- [Project Setup](#project-setup)
- [Development Workflow](#development-workflow)
- [Code Style Guidelines](#code-style-guidelines)
- [PR Checklist](#pr-checklist)
- [Semantic Versioning Policy](#semantic-versioning-policy)

---

## 🛠️ Project Setup

### Prerequisites

- **Node.js** 20 or higher
- **npm** 10 or higher

### Clone and Install

```bash
git clone https://github.com/YOUR_USERNAME/scroll-timeline-react.git
cd scroll-timeline-react
npm ci
```

### Project Structure

```
scroll-timeline-react/
├── src/
│   ├── hooks/
│   │   ├── useScrollTimeline.ts   # Core ScrollTimeline hook
│   │   ├── useViewTimeline.ts     # Core ViewTimeline hook
│   │   └── useAnimationProgress.ts
│   ├── utils/
│   │   ├── support.ts             # Feature detection utilities
│   │   └── scroll.ts              # Scroll math helpers
│   └── index.ts                   # Public API exports
├── demo/                          # Interactive demo app (Vite + React)
├── dist/                          # Build output (do not commit)
├── tsconfig.json
├── tsconfig.lib.json
└── vite.config.ts
```

---

## 🔄 Development Workflow

### Running the Demo

Start the interactive demo app (hot-reloaded, with all 11 animation showcases):

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

> **Tip:** Use Chrome 115+ for the best native experience, or temporarily set `window.__FORCE_SCROLL_TIMELINE_FALLBACK__ = true` in the browser console to test the fallback path.

### Running Tests

```bash
npm test
```

Tests are written in Vitest with `@testing-library/react`. Coverage is measured automatically.

### Building the Library

```bash
npm run build
```

This runs two steps:
1. `vite build` — produces the ESM (`.mjs`) and UMD bundles under `dist/`.
2. `tsc --emitDeclarationOnly -p tsconfig.lib.json` — generates `.d.ts` declaration files.

### Building the Demo

```bash
npm run build:demo
```

### Linting / Type-Checking

```bash
npm run lint
```

Runs `tsc --noEmit` in strict mode. All TypeScript errors must be resolved before merging.

---

## 🎨 Code Style Guidelines

### TypeScript Strict Mode

All source files must compile with `"strict": true`. This includes:

- No implicit `any` types.
- No non-null assertions (`!`) without a comment justifying why.
- Exhaustive checks on union types where applicable.

### No Scroll Listeners on the Native Path

The native (`ScrollTimeline` / `ViewTimeline`) code path **must not add `scroll` event listeners**, except when `trackProgress: true` is explicitly set. This is the core performance guarantee of the library. Any PR that adds scroll listeners to the native path without justification will be rejected.

### JSDoc on Every Export

Every exported function, type, and interface must have a JSDoc comment that explains:

- What the export does.
- All parameters (with `@param` tags).
- The return value (with `@returns` tag).
- A `@example` block for hooks.

```ts
/**
 * Links a CSS animation to the scroll position of a scroll container.
 *
 * @param options - Configuration for the scroll timeline.
 * @returns Refs, styles, and optional reactive progress.
 *
 * @example
 * const { targetRef, targetStyle } = useScrollTimeline({ source: 'root' });
 */
export const useScrollTimeline = (options: ScrollTimelineOptions = {}): ScrollTimelineResult => { ... };
```

### File Organization

- One hook per file, named after the hook (`useScrollTimeline.ts`).
- Utility functions go in `src/utils/`. Keep them pure where possible.
- No default exports — use named exports throughout.

### Formatting

The project uses the default TypeScript/Prettier configuration. Run `npm run lint` before submitting to catch type errors. (Auto-formatting with Prettier will be added in a future release; for now, follow the existing code style.)

---

## ✅ PR Checklist

Before opening a pull request, make sure all of the following are true:

- [ ] **Tests are added or updated** — new features need tests; bug fixes need a regression test.
- [ ] **TypeScript types are updated** — if you added options, update the interface and JSDoc.
- [ ] **Docs are updated** — if behavior changed, update `README.md`. If you added an option, add a row to the API table.
- [ ] **No scroll listeners on the native path** — unless `trackProgress: true` is set by the user.
- [ ] **`npm run lint` passes** — zero TypeScript errors.
- [ ] **`npm test` passes** — all tests green.
- [ ] **`npm run build` succeeds** — the dist output is valid.
- [ ] **No breaking changes** (or the PR is labeled `breaking-change` and the description explains migration).
- [ ] **CHANGELOG.md updated** — add an entry under `[Unreleased]`.

---

## 📦 Semantic Versioning Policy

This project follows [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`):

| Change type | Version bump | Example |
|---|---|---|
| Breaking API change | **MAJOR** (`X.0.0`) | Removing or renaming a returned property |
| New feature (backward-compatible) | **MINOR** (`1.X.0`) | New option, new hook |
| Bug fix or performance improvement | **PATCH** (`1.0.X`) | Fixing fallback edge case |
| Docs-only changes | No version bump | Updating README |
| Dev tooling changes | No version bump | Updating CI, tsconfig |

### Pre-release

Unstable features may be released under a pre-release tag (e.g. `1.1.0-beta.1`). These are published with `npm publish --tag beta` and are not installed by default with `npm install scroll-timeline-react`.

---

## 🙏 Thank You

Every contribution — bug reports, feature requests, documentation improvements, and code — makes this library better. We appreciate your time!
