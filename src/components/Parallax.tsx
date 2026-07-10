import React, { HTMLAttributes, useInsertionEffect } from 'react';
import { useViewTimeline } from '../hooks/useViewTimeline';
import { StyleInjector } from '../utils/styleInjector';
import { DebugMarkers } from './DebugMarkers';

export interface ParallaxProps extends HTMLAttributes<HTMLDivElement> {
  /** 
   * Speed of the parallax effect. 
   * `1` is normal scroll speed (element appears stationary relative to page).
   * `< 1` scrolls slower than the page (e.g. 0.5 for background layers).
   * `> 1` scrolls faster than the page (e.g. 1.5 for foreground layers).
   * @default 0.5
   */
  speed?: number;
  /** Axis to track for scrolling. Default is 'block' (vertical). */
  axis?: 'block' | 'inline' | 'x' | 'y';
  /** Base CSS z-index for layering. Useful for background vs foreground. */
  zIndex?: number;
  /**
   * Easing function for the animation (e.g., 'linear', 'ease-in-out', 'cubic-bezier(...)').
   * Note: In Scroll-Driven Animations, easing controls how the value changes relative to scroll progress, not time.
   * @default 'linear'
   */
  easing?: string;
  
  /**
   * Visual debug mode. Renders neon markers on the screen showing where the `inset` boundaries are.
   * @default false
   */
  debug?: boolean;
}

/**
 * A high-level, declarative component for effortless, GPU-accelerated Parallax effects.
 * Wraps your content and automatically binds it to its position in the viewport.
 * Uses native CSS Scroll-Driven Animations on the compositor thread for 60fps performance.
 */
export const Parallax = React.forwardRef<HTMLDivElement, ParallaxProps>(
  ({ children, speed = 0.5, axis = 'block', zIndex, easing = 'linear', debug = false, style, ...props }, forwardedRef) => {
    // Parallax using ViewTimeline is incredibly performant because it naturally bounds 
    // the animation to the element's intersection with the viewport.
    const { ref: viewRef, style: viewStyle } = useViewTimeline({ axis, inset: 'none' });

    const setRefs = (node: HTMLDivElement | null) => {
      viewRef(node);
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    // We generate a global animation name based solely on the speed value.
    // This allows 100 parallax layers with speed=0.5 to share the exact same <style> tag.
    const animationName = `parallax-speed-${speed.toString().replace('.', '_')}`;
    const translateY = (1 - speed) * 100;

    useInsertionEffect(() => {
      const keyframes = `
        from { transform: translate3d(0, -${translateY}%, 0); }
        to { transform: translate3d(0, ${translateY}%, 0); }
      `;
      StyleInjector.injectKeyframes(animationName, keyframes);
    }, [animationName, translateY]);

    return (
      <div
        ref={setRefs}
        style={{
          ...style,
          ...viewStyle,
          animationName,
          animationTimingFunction: easing,
          zIndex,
          willChange: 'transform',
        }}
        {...props}
      >
        {children}
        {debug && <DebugMarkers inset="none" label={`Parallax`} color="#00ffcc" />}
      </div>
    );
  }
);

Parallax.displayName = 'Parallax';
