import React, { HTMLAttributes, useInsertionEffect } from 'react';
import { useViewTimeline } from '../hooks/useViewTimeline';
import { StyleInjector } from '../utils/styleInjector';
import { hashString } from '../utils/hash';
import { getCustomPresetKeyframes } from '../utils/presets';
import { DebugMarkers } from './DebugMarkers';

export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  /** 
   * Animation preset style.
   * - `fade-up`: Fades in and translates upwards
   * - `scale-in`: Fades in and scales up from 0.9
   * - `blur-reveal`: Fades in and removes blur filter
   * - `slide-right`: Fades in and slides from left to right
   * - `slide-left`: Fades in and slides from right to left
   * - `zoom-out`: Fades in and scales down from 1.1
   * - `rotate-in`: Fades in and rotates from -15deg
   * - `flip-x`: Fades in and flips on X axis
   * - `flip-y`: Fades in and flips on Y axis
   * - `bounce`: Fades in and bounces
   * - `swing`: Fades in and swings
   * - `pulse`: Fades in and pulses size
   * @default 'fade-up'
   */
  preset?: 'fade-up' | 'scale-in' | 'blur-reveal' | 'slide-right' | 'slide-left' | 'zoom-out' | 'rotate-in' | 'flip-x' | 'flip-y' | 'bounce' | 'swing' | 'pulse' | 'custom' | (string & {});
  
  /**
   * Custom CSS keyframes. Provide the raw keyframes block if you want 
   * to use a completely custom animation. 
   * Example: `"from { opacity: 0 } to { opacity: 1 }"`
   */
  keyframes?: string;

  /**
   * CSS inset shorthand. Controls when the animation starts and ends relative to the viewport.
   * For example, `'10% 20%'` means the animation starts when the element is 10% from the bottom,
   * and finishes when it is 20% from the top.
   * @default '10% 20%'
   */
  inset?: string;
  
  /**
   * Easing function for the animation (e.g., 'linear', 'ease-in-out', 'cubic-bezier(...)').
   * Note: In Scroll-Driven Animations, easing controls how the value changes relative to scroll progress, not time.
   * @default 'linear'
   */
  easing?: string;
  
  /**
   * Visual debug mode. Renders neon markers on the screen showing where the `inset` boundaries are.
   * Invaluable for fine-tuning scroll triggers.
   * @default false
   */
  debug?: boolean;
}

/**
 * A declarative component to reveal elements as they scroll into view.
 * Utilizes native CSS ViewTimelines for optimal compositor-thread performance.
 */
export const Reveal = React.forwardRef<HTMLDivElement, RevealProps>(
  ({ children, preset = 'fade-up', keyframes, inset = '10% 20%', easing = 'linear', debug = false, style, ...props }, forwardedRef) => {
    const { ref: viewRef, style: viewStyle } = useViewTimeline({ inset });

    const setRefs = (node: HTMLDivElement | null) => {
      viewRef(node);
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    // Determine the active preset or custom keyframes
    const activePreset = keyframes ? 'custom' : preset;
    
    // For custom keyframes, we deterministically hash the string to avoid DOM duplication
    const customId = keyframes ? hashString(keyframes) : '';
    const animationName = activePreset === 'custom' 
      ? `reveal-custom-${customId}` 
      : `reveal-preset-${activePreset}`;

    useInsertionEffect(() => {
      const cssFrames = keyframes || getCustomPresetKeyframes(activePreset) || '';

      // Inject globally (only once per animation name)
      if (cssFrames) {
        StyleInjector.injectKeyframes(animationName, cssFrames);
      }
    }, [animationName, keyframes, activePreset]);

    return (
      <div
        ref={setRefs}
        style={{
          ...style,
          ...viewStyle,
          animationName,
          animationTimingFunction: easing,
          animationFillMode: 'both',
          willChange: activePreset === 'blur-reveal' ? 'filter, opacity' : 'transform, opacity',
        }}
        {...props}
      >
        {children}
        {debug && <DebugMarkers inset={inset} label={`Reveal (${activePreset})`} />}
      </div>
    );
  }
);

Reveal.displayName = 'Reveal';
