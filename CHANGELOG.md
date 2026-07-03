# Changelog

All notable changes to `scroll-timeline-react` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

> Changes staged for the next release will appear here.

---

## [1.0.0] - 2026-07-02

### Added

#### Architectural Masterpieces (v1.0.0 Final Polish)

- **Global `ScrollEngine` (Singleton Ticker)** — Replaced individual hook event listeners with a centralized Pub/Sub engine. 1,000 components now share a single `scroll` listener and `ResizeObserver`, eliminating memory leaks and main-thread blocking in fallback mode.
- **`StyleInjector` (DOM Bloat Prevention)** — Declarative components (`Reveal`, `Parallax`) now inject their `@keyframes` CSS into the `<head>` exactly once per unique animation, regardless of how many instances are rendered.
- **High-Performance `<Parallax>`** — Refactored to use `useViewTimeline` instead of `useScrollTimeline`. Parallax effects are now naturally bounded by `IntersectionObserver` under the hood, meaning off-screen layers consume 0 CPU cycles.
- **Custom Keyframes in `<Reveal>`** — Added a `keyframes` prop allowing developers to inject completely custom CSS animations directly from JSX while retaining GPU acceleration.

#### Hooks

- **`useScrollTimeline(options?)`** — React hook that links a CSS animation to the scroll position of a configurable scroll container. Supports `axis`, `source` (`'nearest'`, `'root'`, or a custom `RefObject`), and `trackProgress` options. Returns `containerRef`, `targetRef`, `containerStyle`, `targetStyle`, `progress`, and `timeline`.

- **`useViewTimeline(options?)`** — React hook that links a CSS animation to the visibility of a subject element within its scroll container (enter/exit viewport). Supports `axis`, `inset`, and `trackProgress` options. Returns `ref`, `style`, `subjectStyle`, `targetStyle`, `progress`, and `timeline`.

- **`useAnimationProgress(ref, options?)`** — React hook that reads the real-time progress (0–1) of a CSS or WAAPI animation already applied to a ref'd element. Supports optional `animationName` for targeting a specific animation. Returns a `number`.

#### Named View Timeline Support

- `useViewTimeline` now exposes `subjectStyle` and `targetStyle` to enable **named view timelines**. The subject element declares a unique `view-timeline-name` via `subjectStyle`; animated descendant elements link to it via `animation-timeline` in `targetStyle`. This unlocks parent-child scroll animations with full compositor-thread performance (Chrome 115+, Edge 115+, Safari 18+).

#### Automatic Fallback

- All hooks automatically detect browser support via `supportsScrollTimeline()` and `supportsViewTimeline()` utilities.
- On unsupported browsers (Firefox stable, Safari < 18), the fallback path injects `--scroll-progress` / `--view-progress` CSS custom properties updated via passive scroll listeners.
- Animations in the fallback path use `animation-play-state: paused` and `animation-delay: calc(var(--scroll-progress, 0) * -1s)` for a near-identical visual result with no JS animation loop.
- Force-fallback override: `window.__FORCE_SCROLL_TIMELINE_FALLBACK__ = true` for testing.

#### SSR Safety Guards

- All feature-detection utilities include an `isBrowser` guard (`typeof window !== 'undefined'`), making the library safe for use in Next.js, Remix, and other SSR frameworks.
- All hooks use `useEffect` exclusively for DOM interaction, ensuring no server-side errors.

#### Observer Optimizations

- **`IntersectionObserver` gate** — `useViewTimeline` (fallback path) only attaches a scroll listener while the subject element is intersecting the viewport, eliminating unnecessary work for off-screen elements.
- **`ResizeObserver` integration** — Both `useScrollTimeline` and `useViewTimeline` (fallback path) observe layout changes and recalculate progress on resize, preventing stale positions after dynamic content loads.
- **Passive scroll listeners** — All event listeners use `{ passive: true }` to never block scrolling.

#### Demo Application

- 11 interactive animation showcases including:
  - Reading progress bar
  - Scroll-triggered fade-in cards
  - Parallax hero section
  - Apple-style zoom text
  - Horizontal scroll timeline
  - Staggered list reveals
  - Sticky section with progress counter
  - Color-morphing background
  - Image reveal with clip-path
  - 3D card tilt on scroll
  - **Space Dodger** — a mini-game controlled entirely by scroll position (no mouse/keyboard)

---

[Unreleased]: https://github.com/dpawlikowski/scroll-timeline-react/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/dpawlikowski/scroll-timeline-react/releases/tag/v1.0.0
