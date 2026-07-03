import React, { createContext, useContext, useEffect, useState } from 'react';

export interface ScrollTimelineConfig {
  /** Forces the JS fallback path even on supported browsers */
  forceFallback: boolean;
  /** Disables animations if the user prefers reduced motion */
  respectReducedMotion: boolean;
  /** Adds visual outlines and debug info to timelines */
  debugMode: boolean;
}

const defaultConfig: ScrollTimelineConfig = {
  forceFallback: false,
  respectReducedMotion: true,
  debugMode: false,
};

const ScrollTimelineContext = createContext<ScrollTimelineConfig>(defaultConfig);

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
  const mergedConfig = { ...defaultConfig, ...config };
  const [shouldAnimate, setShouldAnimate] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (mergedConfig.forceFallback) {
        (window as any).__FORCE_SCROLL_TIMELINE_FALLBACK__ = true;
      } else {
        delete (window as any).__FORCE_SCROLL_TIMELINE_FALLBACK__;
      }

      if (mergedConfig.respectReducedMotion) {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setShouldAnimate(!mediaQuery.matches);
        const listener = (e: MediaQueryListEvent) => setShouldAnimate(!e.matches);
        mediaQuery.addEventListener('change', listener);
        return () => mediaQuery.removeEventListener('change', listener);
      }
    }
  }, [mergedConfig.forceFallback, mergedConfig.respectReducedMotion]);

  if (!shouldAnimate) {
    // If reduced motion is preferred, we skip the provider context 
    // and let components render statically without animation bindings.
    // Alternatively, we can pass a flag down the context.
    return <>{children}</>;
  }

  return (
    <ScrollTimelineContext.Provider value={mergedConfig}>
      {children}
    </ScrollTimelineContext.Provider>
  );
};

export const useScrollTimelineConfig = () => useContext(ScrollTimelineContext);
