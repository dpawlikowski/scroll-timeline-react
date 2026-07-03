import { useState, useEffect, useRef } from 'react';
import { getScrollParent } from '../utils/scroll';
import { ScrollEngine } from '../utils/engine';

export interface AnimationProgressOptions {
  animationName?: string;
}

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
        else if (effectTiming?.phase === 'before') p = 0;
        else if (effectTiming?.phase === 'after') p = 1;
        else {
          const style = window.getComputedStyle(targetRef.current);
          const scrollVal = style.getPropertyValue('--scroll-progress').trim();
          const viewVal = style.getPropertyValue('--view-progress').trim();
          p = parseFloat(scrollVal || viewVal) || 0;
        }
      } else {
        const style = window.getComputedStyle(targetRef.current);
        const scrollVal = style.getPropertyValue('--scroll-progress').trim();
        const viewVal = style.getPropertyValue('--view-progress').trim();
        p = parseFloat(scrollVal || viewVal) || 0;
      }

      if (Math.abs(lastProgressRef.current - p) > 0.0001) {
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
