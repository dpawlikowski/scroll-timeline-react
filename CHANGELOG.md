# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `<ScrollProgressBar>` component for highly performant reading progress tracking using GPU-accelerated `transform: scaleX`.
- `<MouseParallax>` component for interactive, inertia-based mouse tracking bypassing React re-renders.
- DJB2 hashing algorithm to prevent DOM bloat when using custom `keyframes` in `<Reveal>`.
- Global `defineScrollPreset` utility for building custom animation libraries natively into the scroll engine.
- Easing property (`easing`) to `<Reveal>` and `<Parallax>` for custom scroll-progress easing curves.
- New presets for `<Reveal>`: `slide-right`, `slide-left`, `zoom-out`, `rotate-in`, `flip-x`, `flip-y`, `bounce`, `swing`, `pulse`.
- Full English translation of the documentation.

### Changed
- Refactored `<Reveal>` to use deterministic hashing instead of `Math.random()` for keyframe injection, improving memory footprint and DX.

## [1.0.0] - 2026-07-02

### Added
- `useScrollTimeline` and `useViewTimeline` React hooks for native CSS Scroll-Driven Animations.
- `<Parallax>` component with compositor-thread hardware acceleration.
- `<Reveal>` component with automatic intersection observers and DOM injection.
- Centralized `ScrollEngine` singleton to handle thousands of elements with a single passive scroll listener for legacy browser fallback.
- `StyleInjector` singleton to ensure DOM is not bloated with duplicate `@keyframes`.

---

[Unreleased]: https://github.com/dpawlikowski/scroll-timeline-react/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/dpawlikowski/scroll-timeline-react/releases/tag/v1.0.0
