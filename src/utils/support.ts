/**
 * @module support
 * Browser feature detection utilities for CSS Scroll-Driven Animations.
 * All detections are SSR-safe (guarded by `isBrowser`).
 */

/** True when executed inside a browser environment (not SSR/Node). */
export const isBrowser = typeof window !== 'undefined';

export const resetSupportCacheForTesting = () => {
  cachedScrollSupport = null;
  cachedViewSupport = null;
};

declare global {
  interface Window {
    /**
     * Set to `true` to force the fallback path even in browsers that natively
     * support Scroll-Driven Animations. Useful for testing or visual debugging.
     * @example
     * window.__FORCE_SCROLL_TIMELINE_FALLBACK__ = true;
     */
    __FORCE_SCROLL_TIMELINE_FALLBACK__?: boolean;
  }
}

let cachedScrollSupport: boolean | null = null;

/**
 * Checks whether the browser natively supports `ScrollTimeline`.
 *
 * Detection strategy (in priority order):
 * 1. `window.ScrollTimeline` constructor exists (Chromium 115+)
 * 2. `CSS.supports('animation-timeline: scroll()')` returns true
 *
 * Can be overridden via `window.__FORCE_SCROLL_TIMELINE_FALLBACK__ = true`
 * for testing purposes.
 *
 * @returns `true` when native ScrollTimeline is available, `false` otherwise.
 */
export const supportsScrollTimeline = (): boolean => {
  if (!isBrowser) return false;
  if (window.__FORCE_SCROLL_TIMELINE_FALLBACK__) return false;
  
  if (cachedScrollSupport !== null) return cachedScrollSupport;

  let supported = false;
  if (typeof (window as any).ScrollTimeline !== 'undefined') {
    supported = true;
  } else if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function') {
    if (
      CSS.supports('animation-timeline: scroll()') ||
      CSS.supports('animation-timeline: scroll(nearest block)')
    ) {
      supported = true;
    }
  }
  
  cachedScrollSupport = supported;
  return supported;
};

let cachedViewSupport: boolean | null = null;

/**
 * Checks whether the browser natively supports `ViewTimeline`.
 *
 * Detection strategy (in priority order):
 * 1. `window.ViewTimeline` constructor exists (Chromium 115+)
 * 2. `CSS.supports('animation-timeline: view()')` returns true
 *
 * Can be overridden via `window.__FORCE_SCROLL_TIMELINE_FALLBACK__ = true`
 * for testing purposes.
 *
 * @returns `true` when native ViewTimeline is available, `false` otherwise.
 */
export const supportsViewTimeline = (): boolean => {
  if (!isBrowser) return false;
  if (window.__FORCE_SCROLL_TIMELINE_FALLBACK__) return false;
  
  if (cachedViewSupport !== null) return cachedViewSupport;

  let supported = false;
  if (typeof (window as any).ViewTimeline !== 'undefined') {
    supported = true;
  } else if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function') {
    if (
      CSS.supports('animation-timeline: view()') ||
      CSS.supports('animation-timeline: view(block)')
    ) {
      supported = true;
    }
  }
  
  cachedViewSupport = supported;
  return supported;
};
