import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export interface ScrollTimelineConfig {
  /** Forces the JS fallback path even on supported browsers */
  forceFallback: boolean;
  /** Disables animations if the user prefers reduced motion */
  respectReducedMotion: boolean;
  /** Adds visual outlines and debug info to timelines */
  debugMode: boolean;
}

/**
 * The value exposed on the context: the resolved config plus `shouldAnimate`,
 * a live flag that is `false` when {@link ScrollTimelineConfig.respectReducedMotion}
 * is enabled and the user has requested reduced motion. Consumers gate their
 * animation work on it.
 */
export interface ScrollTimelineContextValue extends ScrollTimelineConfig {
  shouldAnimate: boolean;
}

const defaultConfig: ScrollTimelineConfig = {
  forceFallback: false,
  respectReducedMotion: true,
  debugMode: false,
};

const defaultContextValue: ScrollTimelineContextValue = {
  ...defaultConfig,
  shouldAnimate: true,
};

const ScrollTimelineContext = createContext<ScrollTimelineContextValue>(defaultContextValue);

/** Global window flag other modules read to force the JS fallback path. */
const FORCE_FALLBACK_FLAG = '__FORCE_SCROLL_TIMELINE_FALLBACK__';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

type FallbackWindow = Window & { [FORCE_FALLBACK_FLAG]?: boolean };

export interface ScrollTimelineProviderProps {
  config?: Partial<ScrollTimelineConfig>;
  children: React.ReactNode;
}

/**
 * Global configuration provider for the scroll-timeline-react framework.
 * Use this at the root of your application to control global behavior like
 * reduced motion accessibility and fallback forcing.
 */
export const ScrollTimelineProvider: React.FC<ScrollTimelineProviderProps> = ({
  config,
  children,
}) => {
  const forceFallback = config?.forceFallback ?? defaultConfig.forceFallback;
  const respectReducedMotion = config?.respectReducedMotion ?? defaultConfig.respectReducedMotion;
  const debugMode = config?.debugMode ?? defaultConfig.debugMode;

  const [shouldAnimate, setShouldAnimate] = useState(true);

  // Publish (and, crucially, retract) the global fallback flag. Retracting it on
  // unmount / when forceFallback turns off prevents one short-lived provider from
  // permanently forcing every other consumer in the app into the fallback path.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as FallbackWindow;
    if (forceFallback) {
      w[FORCE_FALLBACK_FLAG] = true;
    } else {
      delete w[FORCE_FALLBACK_FLAG];
    }
    return () => {
      delete w[FORCE_FALLBACK_FLAG];
    };
  }, [forceFallback]);

  // Track the reduced-motion preference so consumers can honour it. This never
  // unmounts the provider (which would silently drop the rest of the config).
  useEffect(() => {
    if (typeof window === 'undefined' || !respectReducedMotion) {
      setShouldAnimate(true);
      return;
    }
    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    setShouldAnimate(!mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setShouldAnimate(!e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, [respectReducedMotion]);

  const value = useMemo<ScrollTimelineContextValue>(
    () => ({ forceFallback, respectReducedMotion, debugMode, shouldAnimate }),
    [forceFallback, respectReducedMotion, debugMode, shouldAnimate],
  );

  return <ScrollTimelineContext.Provider value={value}>{children}</ScrollTimelineContext.Provider>;
};

export const useScrollTimelineConfig = () => useContext(ScrollTimelineContext);
