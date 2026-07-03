import React, { HTMLAttributes, useInsertionEffect } from 'react';
import { useViewTimeline } from '../hooks/useViewTimeline';
import { StyleInjector } from '../utils/styleInjector';
import { hashString } from '../utils/hash';
import { getCustomPresetKeyframes } from '../utils/presets';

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
}

/**
 * A declarative component to reveal elements as they scroll into view.
 * Utilizes native CSS ViewTimelines for optimal compositor-thread performance.
 */
export const Reveal = React.forwardRef<HTMLDivElement, RevealProps>(
  ({ children, preset = 'fade-up', keyframes, inset = '10% 20%', easing = 'linear', style, ...props }, forwardedRef) => {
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
      let cssFrames = keyframes || getCustomPresetKeyframes(activePreset) || '';
      
      if (activePreset === 'fade-up') {
        cssFrames = `
          0% { opacity: 0; transform: translate3d(0, 40px, 0); }
          100% { opacity: 1; transform: translate3d(0, 0, 0); }
        `;
      } else if (activePreset === 'scale-in') {
        cssFrames = `
          0% { opacity: 0; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        `;
      } else if (activePreset === 'blur-reveal') {
        cssFrames = `
          0% { opacity: 0; filter: blur(10px); }
          100% { opacity: 1; filter: blur(0px); }
        `;
      } else if (activePreset === 'slide-right') {
        cssFrames = `
          0% { opacity: 0; transform: translate3d(-40px, 0, 0); }
          100% { opacity: 1; transform: translate3d(0, 0, 0); }
        `;
      } else if (activePreset === 'slide-left') {
        cssFrames = `
          0% { opacity: 0; transform: translate3d(40px, 0, 0); }
          100% { opacity: 1; transform: translate3d(0, 0, 0); }
        `;
      } else if (activePreset === 'zoom-out') {
        cssFrames = `
          0% { opacity: 0; transform: scale(1.1); }
          100% { opacity: 1; transform: scale(1); }
        `;
      } else if (activePreset === 'rotate-in') {
        cssFrames = `
          0% { opacity: 0; transform: rotate(-15deg); }
          100% { opacity: 1; transform: rotate(0deg); }
        `;
      } else if (activePreset === 'flip-x') {
        cssFrames = `
          0% { opacity: 0; transform: perspective(400px) rotateX(90deg); }
          100% { opacity: 1; transform: perspective(400px) rotateX(0deg); }
        `;
      } else if (activePreset === 'flip-y') {
        cssFrames = `
          0% { opacity: 0; transform: perspective(400px) rotateY(90deg); }
          100% { opacity: 1; transform: perspective(400px) rotateY(0deg); }
        `;
      } else if (activePreset === 'bounce') {
        cssFrames = `
          0% { opacity: 0; transform: translateY(40px); }
          50% { opacity: 1; transform: translateY(-10px); }
          75% { transform: translateY(5px); }
          100% { opacity: 1; transform: translateY(0); }
        `;
      } else if (activePreset === 'swing') {
        cssFrames = `
          0% { opacity: 0; transform: rotate(15deg); }
          50% { opacity: 1; transform: rotate(-10deg); }
          75% { transform: rotate(5deg); }
          100% { opacity: 1; transform: rotate(0deg); }
        `;
      } else if (activePreset === 'pulse') {
        cssFrames = `
          0% { opacity: 0; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        `;
      }

      // Inject globally (only once per animation name)
      StyleInjector.injectKeyframes(animationName, cssFrames);
    }, [animationName, activePreset, keyframes]);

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
      </div>
    );
  }
);

Reveal.displayName = 'Reveal';
