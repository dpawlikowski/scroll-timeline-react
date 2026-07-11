import { useEffect, useRef } from 'react';

export interface ScrollEventConfig {
  /**
   * A threshold between 0 and 1 representing a scroll progress point.
   * When progress crosses this value (in either direction), the callback fires.
   */
  at: number;

  /**
   * Callback fired when progress crosses the threshold going forward (scrolling down).
   */
  onEnter?: () => void;

  /**
   * Callback fired when progress crosses the threshold going backward (scrolling up).
   */
  onLeave?: () => void;

  /**
   * If true, the `onEnter` callback fires only once. Useful for analytics.
   * @default false
   */
  once?: boolean;
}

/**
 * Attaches event callbacks to scroll progress thresholds.
 *
 * Solves the common need to fire analytics, lazy-load content, or trigger
 * side effects at specific scroll positions — without writing manual scroll listeners.
 *
 * @param progress - A reactive progress value (0 to 1), typically from `useScrollTimeline` or `useViewTimeline`.
 * @param events - An array of event configurations specifying thresholds and callbacks.
 *
 * @example
 * ```tsx
 * const { progress } = useViewTimeline({ trackProgress: true });
 *
 * useScrollEvent(progress, [
 *   { at: 0.25, onEnter: () => analytics.track('section_visible') },
 *   { at: 0.5, onEnter: () => setCounterRunning(true), once: true },
 *   { at: 0.9, onEnter: () => prefetchNextPage() },
 * ]);
 * ```
 */
export function useScrollEvent(progress: number, events: ScrollEventConfig[]): void {
  const prevProgressRef = useRef(progress);
  const firedOnceRef = useRef<Set<number>>(new Set());

  // Keep the latest events in a ref so the crossing-detection effect can depend
  // solely on `progress`. Otherwise the common usage of passing an inline array
  // literal (see the JSDoc example) would re-run the effect on every parent
  // render, not just when progress actually changes.
  const eventsRef = useRef(events);
  eventsRef.current = events;

  useEffect(() => {
    const prev = prevProgressRef.current;

    for (const event of eventsRef.current) {
      const crossedForward = prev < event.at && progress >= event.at;
      const crossedBackward = prev >= event.at && progress < event.at;

      if (crossedForward && event.onEnter) {
        if (event.once && firedOnceRef.current.has(event.at)) continue;
        event.onEnter();
        if (event.once) firedOnceRef.current.add(event.at);
      }

      if (crossedBackward && event.onLeave) {
        event.onLeave();
      }
    }

    prevProgressRef.current = progress;
  }, [progress]);
}
