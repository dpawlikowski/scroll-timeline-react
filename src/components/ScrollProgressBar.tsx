import React, { HTMLAttributes, useInsertionEffect } from 'react';
import { useScrollTimeline, ScrollTimelineOptions } from '../hooks/useScrollTimeline';
import { StyleInjector } from '../utils/styleInjector';

export interface ScrollProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The source element whose scroll position drives the progress bar.
   * If not provided, it defaults to the document scrolling element.
   */
  source?: ScrollTimelineOptions['source'];
  
  /**
   * The scroll axis to track.
   * @default 'block'
   */
  axis?: ScrollTimelineOptions['axis'];
  
  /**
   * Position of the progress bar on the screen.
   * @default 'top'
   */
  position?: 'top' | 'bottom' | 'custom';
  
  /**
   * Height of the progress bar.
   * @default '4px'
   */
  height?: string;
  
  /**
   * Color of the progress bar.
   * @default '#3b82f6'
   */
  color?: string;
  
  /**
   * Base z-index for the progress bar.
   * @default 9999
   */
  zIndex?: number;
}

/**
 * A highly performant reading progress bar driven by scroll position.
 * It uses `transform: scaleX()` for 100% compositor-thread GPU acceleration,
 * ensuring zero layout thrashing or main-thread repaints.
 */
export const ScrollProgressBar = React.forwardRef<HTMLDivElement, ScrollProgressBarProps>(
  ({ 
    source, 
    axis = 'block', 
    position = 'top',
    height = '4px',
    color = '#3b82f6',
    zIndex = 9999,
    style, 
    ...props 
  }, forwardedRef) => {
    
    // We don't track progress in JS, just get the CSS timeline mapping
    const { containerRef, targetRef, containerStyle, targetStyle } = useScrollTimeline({ 
      source, 
      axis,
      trackProgress: false // We rely purely on CSS for performance
    });

    const setRefs = (node: HTMLDivElement | null) => {
      targetRef(node);
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    // We only need one global keyframes definition for scaleX(0) to scaleX(1)
    const animationName = 'scroll-progress-bar-scale-x';

    useInsertionEffect(() => {
      StyleInjector.injectKeyframes(animationName, `
        0% { transform: scaleX(0); }
        100% { transform: scaleX(1); }
      `);
    }, []);

    const positionStyles: React.CSSProperties = position === 'custom' ? {} : {
      position: 'fixed',
      left: 0,
      right: 0,
      top: position === 'top' ? 0 : 'auto',
      bottom: position === 'bottom' ? 0 : 'auto',
      height,
      backgroundColor: color,
      zIndex,
      transformOrigin: '0% 50%',
      willChange: 'transform'
    };

    return (
      <div ref={containerRef} style={containerStyle}>
        <div
          ref={setRefs}
          style={{
            ...positionStyles,
            ...targetStyle,
            ...style,
            animationName,
            animationTimingFunction: 'linear',
            animationFillMode: 'both',
          }}
          {...props}
        />
      </div>
    );
  }
);

ScrollProgressBar.displayName = 'ScrollProgressBar';
