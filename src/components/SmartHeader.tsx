import React, { useRef, useState } from 'react';
import { useScrollTimeline } from '../hooks/useScrollTimeline';

export interface SmartHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Threshold in pixels after which the header becomes "active".
   * E.g., '20px'
   * @default '20px'
   */
  threshold?: string;
  
  /**
   * The style to apply when the page is scrolled past the threshold.
   */
  activeStyle?: React.CSSProperties;
  
  /**
   * The style to apply when the page is at the very top.
   */
  idleStyle?: React.CSSProperties;
  
  children: React.ReactNode;
}

/**
 * A SaaS-style Smart Header that transitions its styles (like box-shadow or background)
 * based purely on scroll position, without any React state updates.
 *
 * It uses the `animation-range` CSS property to interpolate the transition
 * precisely over the specified threshold (e.g., from 0px to 20px of scroll).
 */
export const SmartHeader = React.forwardRef<HTMLDivElement, SmartHeaderProps>(
  ({ children, threshold = '20px', activeStyle = {}, idleStyle = {}, style, className, ...rest }, externalRef) => {
    
    // We use useScrollTimeline but we override the animation-range manually
    const { targetStyle } = useScrollTimeline({
      source: 'root',
      axis: 'block'
    });

    const headerRef = useRef<HTMLDivElement>(null);
    const [uid] = useState(() => Math.random().toString(36).substring(2, 9));

    // Ref forwarding
    const setRef = (el: HTMLDivElement | null) => {
      (headerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
      if (typeof externalRef === 'function') externalRef(el);
      else if (externalRef) (externalRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    };

    // Construct the CSS string for the keyframes based on the React style objects
    const idleCss = Object.entries(idleStyle).map(([k, v]) => `${k.replace(/([A-Z])/g, "-$1").toLowerCase()}: ${v};`).join(' ');
    const activeCss = Object.entries(activeStyle).map(([k, v]) => `${k.replace(/([A-Z])/g, "-$1").toLowerCase()}: ${v};`).join(' ');

    return (
      <header
        ref={setRef}
        className={className}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1000,
          ...style,
          ...idleStyle, // Base state
          ...targetStyle, // Injects native scroll timeline
          animationName: `smart-header-${uid}`,
          animationTimingFunction: 'linear',
          animationFillMode: 'forwards',
          // Magic: Map the entire animation 0-100% to the exact scroll pixel range
          animationRange: `0px ${threshold}`,
        }}
        {...rest}
      >
        <style dangerouslySetInnerHTML={{
          __html: `
            @keyframes smart-header-${uid} {
              0% { ${idleCss} }
              100% { ${activeCss} }
            }
          `
        }} />
        {children}
      </header>
    );
  }
);

SmartHeader.displayName = 'SmartHeader';
