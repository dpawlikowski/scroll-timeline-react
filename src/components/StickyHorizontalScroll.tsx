import React, { useRef, useLayoutEffect, useState } from 'react';
import { useScrollTimeline } from '../hooks/useScrollTimeline';

export interface StickyHorizontalScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The scrollable width of the horizontal container.
   * E.g., '300vw' means scrolling takes 3 viewport heights to complete.
   */
  width: string;
  
  /**
   * Easing function for the horizontal movement.
   * @default 'linear'
   */
  easing?: string;
  
  children: React.ReactNode;
}

/**
 * Creates a section that "pins" (sticks) to the top of the viewport
 * and translates its children horizontally as the user scrolls down.
 *
 * Uses native CSS Scroll-Driven Animations or the highly optimized fallback engine.
 * 
 * @example
 * ```tsx
 * <StickyHorizontalScroll width="300vw">
 *   <div style={{ display: 'flex', width: '300vw' }}>
 *     <Card /><Card /><Card />
 *   </div>
 * </StickyHorizontalScroll>
 * ```
 */
export const StickyHorizontalScroll = React.forwardRef<HTMLDivElement, StickyHorizontalScrollProps>(
  ({ children, width, easing = 'linear', style, className, ...rest }, ref) => {
    // 1. The outer wrapper creates the scrollable height.
    // E.g., if width is 300vw, we make the wrapper 300vh tall so it takes
    // 3 viewport heights of scrolling to get through it.
    
    const [wrapperHeight, setWrapperHeight] = useState<string>('100vh');
    const innerRef = useRef<HTMLDivElement>(null);
    
    // We use useScrollTimeline on the wrapper itself
    const { containerRef, targetStyle } = useScrollTimeline({
      source: 'root',
      axis: 'block'
    });
    
    // We parse the requested width to calculate the wrapper height
    useLayoutEffect(() => {
      // Rough heuristic: map 'vw' to 'vh', '%' to 'vh' mapping.
      // This allows the scroll distance to roughly match the physical scroll width.
      let h = width;
      if (width.includes('vw')) {
        h = width.replace('vw', 'vh');
      } else if (width.includes('%')) {
         h = width.replace('%', 'vh'); // simplistic mapping for demo purposes
      }
      setWrapperHeight(`calc(${h} - 100vh)`); // Subtract 1 viewport to account for the sticky viewport
    }, [width]);

    // Handle ref forwarding
    const setContainerRef = (el: HTMLDivElement | null) => {
      containerRef(el);
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
    };

    // Construct the translation animation
    // The target element slides from 0 to -(width - 100vw)
    const animationKeyframes = `
      0% { transform: translateX(0); }
      100% { transform: translateX(calc(-100% + 100vw)); }
    `;

    return (
      <div 
        ref={setContainerRef}
        className={className}
        style={{
          height: `calc(${wrapperHeight} + 100vh)`,
          position: 'relative',
          ...style
        }}
        {...rest}
      >
        <div style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden'
        }}>
          {/* Inject dynamic keyframes for this specific instance */}
          <style dangerouslySetInnerHTML={{
            __html: `
              @keyframes hs-anim-${Math.abs(width.hashCode ? width.hashCode() : 12345)} {
                ${animationKeyframes}
              }
            `
          }} />
          <div 
            ref={innerRef}
            data-testid="hs-animated-div"
            style={{
              width,
              height: '100%',
              willChange: 'transform',
              animationName: `hs-anim-${Math.abs(width.hashCode ? width.hashCode() : 12345)}`,
              animationTimingFunction: easing,
              animationFillMode: 'both',
              ...targetStyle, // Injects animation-timeline natively
            }}
          >
            {children}
          </div>
        </div>
      </div>
    );
  }
);

StickyHorizontalScroll.displayName = 'StickyHorizontalScroll';

// Polyfill hashcode for stable animation naming
declare global {
  interface String {
    hashCode(): number;
  }
}
if (!String.prototype.hashCode) {
  String.prototype.hashCode = function() {
    let hash = 0, i, chr;
    if (this.length === 0) return hash;
    for (i = 0; i < this.length; i++) {
      chr   = this.charCodeAt(i);
      hash  = ((hash << 5) - hash) + chr;
      hash |= 0; // Convert to 32bit integer
    }
    return hash;
  };
}
