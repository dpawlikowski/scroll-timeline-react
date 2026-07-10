import React, { HTMLAttributes, useEffect } from 'react';
import { globalMouseEngine } from '../utils/mouseEngine';

export interface MouseParallaxProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The multiplier for the movement. Higher value means it moves more.
   * @default 20
   */
  strength?: number;
  
  /**
   * Interpolation factor (0 to 1). 
   * A lower value creates a stronger "inertia" or "lag" effect (the element catches up slowly).
   * A value of 1 means it tracks the mouse instantly with no delay.
   * @default 0.1
   */
  lerp?: number;
  
  /**
   * Reverse the movement direction.
   * @default false
   */
  reverse?: boolean;
}

/**
 * A highly performant component that creates a parallax effect based on mouse movement.
 * It bypasses React state entirely, using a global LERP loop and writing directly to the DOM.
 */
export const MouseParallax = React.forwardRef<HTMLDivElement, MouseParallaxProps>(
  ({ children, strength = 20, lerp = 0.1, reverse = false, style, ...props }, forwardedRef) => {
    const internalRef = React.useRef<HTMLDivElement>(null) as React.MutableRefObject<HTMLDivElement | null>;

    // Sync refs
    const setRefs = (node: HTMLDivElement | null) => {
      internalRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    useEffect(() => {
      if (!internalRef.current) return;

      const element = internalRef.current;
      const multiplier = reverse ? -strength : strength;

      // Subscribe to the global highly optimized mouse engine
      const subId = globalMouseEngine.subscribe(lerp, (x, y) => {
        // Direct DOM mutation for 0% React overhead
        element.style.transform = `translate3d(${x * multiplier}px, ${y * multiplier}px, 0)`;
      });

      return () => {
        globalMouseEngine.unsubscribe(subId);
        // Reset transform on unmount just in case
        if (element) {
          element.style.transform = '';
        }
      };
    }, [strength, lerp, reverse]);

    return (
      <div ref={setRefs} style={{ willChange: 'transform', ...style }} {...props}>
        {children}
      </div>
    );
  }
);

MouseParallax.displayName = 'MouseParallax';
