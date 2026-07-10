/**
 * @module scroll-timeline-react
 *
 * React hooks for native CSS Scroll-Driven Animations.
 * Zero JS scroll listeners on the main thread when the browser supports the native API.
 * Automatic fallback via CSS custom properties + negative animation-delay for
 * Firefox and older Safari.
 *
 * @example
 * ```tsx
 * import { useViewTimeline } from 'scroll-timeline-react';
 *
 * function FadeIn({ children }) {
 *   const { ref, style } = useViewTimeline();
 *   return <div ref={ref} className="my-fade-in" style={style}>{children}</div>;
 * }
 * ```
 */

export { useScrollTimeline } from './hooks/useScrollTimeline';
export type { ScrollTimelineOptions, ScrollTimelineResult } from './hooks/useScrollTimeline';

export { useViewTimeline } from './hooks/useViewTimeline';
export type { ViewTimelineOptions, ViewTimelineResult } from './hooks/useViewTimeline';

export { useAnimationProgress } from './hooks/useAnimationProgress';
export type { AnimationProgressOptions } from './hooks/useAnimationProgress';

export { Parallax } from './components/Parallax';
export type { ParallaxProps } from './components/Parallax';

export { Reveal } from './components/Reveal';
export type { RevealProps } from './components/Reveal';

export { MouseParallax } from './components/MouseParallax';
export type { MouseParallaxProps } from './components/MouseParallax';

export { ScrollParticles } from './components/ScrollParticles';
export type { ScrollParticlesProps } from './components/ScrollParticles';

export { ScrollProgressBar } from './components/ScrollProgressBar';
export type { ScrollProgressBarProps } from './components/ScrollProgressBar';

export { ScrollTimelineProvider, useScrollTimelineConfig } from './components/ScrollTimelineProvider';
export type { ScrollTimelineConfig, ScrollTimelineProviderProps } from './components/ScrollTimelineProvider';

export { useAdaptiveTimeline } from './hooks/useAdaptiveTimeline';
export type { AdaptiveConfig } from './hooks/useAdaptiveTimeline';

export { ScrollTimelineDevTools } from './components/ScrollTimelineDevTools';

export { Sequence } from './components/Sequence';
export type { SequenceItem, SequenceProps } from './components/Sequence';

export { DiscreteReveal } from './components/DiscreteReveal';
export type { DiscreteRevealProps } from './components/DiscreteReveal';

export { useScrollEvent } from './hooks/useScrollEvent';
export type { ScrollEventConfig } from './hooks/useScrollEvent';

export { useScrollCSSVar } from './hooks/useScrollCSSVar';
export type { ScrollCSSVarOptions } from './hooks/useScrollCSSVar';

export { ImageSequence } from './components/ImageSequence';
export type { ImageSequenceProps } from './components/ImageSequence';

export { StickyHorizontalScroll } from './components/StickyHorizontalScroll';
export type { StickyHorizontalScrollProps } from './components/StickyHorizontalScroll';

export { SmartHeader } from './components/SmartHeader';
export type { SmartHeaderProps } from './components/SmartHeader';

export {
  isBrowser,
  supportsScrollTimeline,
  supportsViewTimeline,
} from './utils/support';
export { getScrollParent, getScrollProgress, parseInset, getViewProgress } from './utils/scroll';

// Presets & Utilities
export { defineScrollPreset } from './utils/presets';
