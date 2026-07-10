import { useState, useEffect, useRef } from 'react';
import { getScrollParent } from '../utils/scroll';
import { ScrollEngine } from '../utils/engine';

export interface AnimationProgressOptions {
  animationName?: string;
}

/**
 * Smallest progress change worth a state update. Scroll fires far more often
 * than the eye can perceive; ignoring sub-epsilon deltas avoids re-render
 * churn without any visible stepping.
 */
const PROGRESS_EPSILON = 0.0001;
const PROGRESS_START = 0;
const PROGRESS_END = 1;

/** Reads the fallback scroll/view progress a timeline publishes as CSS custom properties. */
const readProgressFromCssVars = (el: HTMLElement): number => {
  const style = window.getComputedStyle(el);
  const scrollValue = style.getPropertyValue('--scroll-progress').trim();
  const viewValue = style.getPropertyValue('--view-progress').trim();
  return parseFloat(scrollValue || viewValue) || PROGRESS_START;
};

export const useAnimationProgress = (
  targetRef: React.RefObject<HTMLElement | null>,
  options: AnimationProgressOptions = {}
): number => {
  const { animationName } = options;
  const [progress, setProgress] = useState(0);
  const lastProgressRef = useRef(0);

  useEffect(() => {
    const node = targetRef.current;
    if (!node) return;

    const scrollParent = getScrollParent(node);
    const scrollContainer = scrollParent === window ? window : scrollParent;

    const updateProgress = () => {
      if (!targetRef.current) return;

      const validAnimations = targetRef.current.getAnimations({ subtree: true }).filter(
        (a) => typeof (a as any).animationName === 'string' || typeof a.id === 'string' && a.id !== ''
      );

      let p = 0;

      if (validAnimations.length > 0) {
        let activeAnim = validAnimations.find(
          (a) => (a as any).animationName === animationName || a.id === animationName
        );
        if (!activeAnim && validAnimations.length > 0) {
          activeAnim = validAnimations[0]; 
        }
        if (!activeAnim) return;

        const timing = activeAnim.effect?.getComputedTiming();
        const effectTiming = timing as any;

        if (typeof effectTiming?.progress === 'number') p = effectTiming.progress;
        else if (effectTiming?.phase === 'before') p = PROGRESS_START;
        else if (effectTiming?.phase === 'after') p = PROGRESS_END;
        else p = readProgressFromCssVars(targetRef.current);
      } else {
        p = readProgressFromCssVars(targetRef.current);
      }

      if (Math.abs(lastProgressRef.current - p) > PROGRESS_EPSILON) {
        lastProgressRef.current = p;
        setProgress(p);
      }
    };

    const unsubs: (() => void)[] = [];
    
    unsubs.push(ScrollEngine.subscribeScroll(scrollContainer, updateProgress));
    unsubs.push(ScrollEngine.subscribeResize(node, updateProgress));
    
    // We observe the scrollParent for resizes unless it's window (ScrollEngine handles global window resizes via elements anyway)
    if (scrollParent !== window) {
      unsubs.push(ScrollEngine.subscribeResize(scrollParent as HTMLElement, updateProgress));
    }

    requestAnimationFrame(updateProgress);

    return () => {
      unsubs.forEach(unsub => unsub());
    };
  }, [targetRef, animationName]);

  return progress;
};
