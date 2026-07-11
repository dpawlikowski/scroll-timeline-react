import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { supportsScrollTimeline } from '../utils/support';
import { getScrollParent, getScrollProgress } from '../utils/scroll';
import { scheduleRead, scheduleWrite } from '../utils/batcher';
import { ScrollEngine } from '../utils/engine';
import { getScrollTimelineConstructor } from '../utils/nativeTimeline';

export interface ScrollTimelineOptions {
  axis?: 'block' | 'inline' | 'x' | 'y';
  source?: 'root' | 'nearest' | React.RefObject<HTMLElement | null>;
  trackProgress?: boolean;
}

export interface ScrollTimelineResult {
  containerRef: React.RefCallback<HTMLElement>;
  targetRef: React.RefCallback<HTMLElement>;
  containerStyle: React.CSSProperties;
  targetStyle: React.CSSProperties;
  progress: number;
  timeline: AnimationTimeline | null;
}

export const useScrollTimeline = (options: ScrollTimelineOptions = {}): ScrollTimelineResult => {
  const { axis = 'block', source = 'nearest', trackProgress = false } = options;

  const [containerNode, setContainerNode] = useState<HTMLElement | null>(null);
  const [targetNode, setTargetNode] = useState<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const lastProgressRef = useRef(0);
  const [timeline, setTimeline] = useState<AnimationTimeline | null>(null);

  const uniqueTimelineName = useMemo(
    () => `--scroll-timeline-${Math.random().toString(36).substring(2, 9)}`,
    []
  );

  const containerRef = useCallback((node: HTMLElement | null) => setContainerNode(node), []);
  const targetRef = useCallback((node: HTMLElement | null) => setTargetNode(node), []);

  useEffect(() => {
    if (!targetNode) return;

    const hasNative = supportsScrollTimeline();
    
    // Resolve scrolling container
    let resolvedSource: HTMLElement | Window = window;
    if (source === 'nearest') resolvedSource = getScrollParent(targetNode);
    else if (source === 'root') resolvedSource = window;
    else if (source && typeof source !== 'string' && source.current) resolvedSource = source.current;
    else if (containerNode) resolvedSource = containerNode;

    const scrollContainer = resolvedSource;
    // `resolvedSource` is only ever `window` or an HTMLElement, so the non-window
    // branch is necessarily an Element — the native ScrollTimeline scrolls the
    // documentElement in place of the window.
    const nativeSource: Element =
      resolvedSource === window ? document.documentElement : (resolvedSource as HTMLElement);

    // Native Timeline Setup
    const ScrollTimelineCtor = getScrollTimelineConstructor();
    if (hasNative && ScrollTimelineCtor) {
      try {
        setTimeline(new ScrollTimelineCtor({ source: nativeSource, axis }));
      } catch {
        // Fallback silently if the native implementation fails (e.g. experimental flags)
      }
    }

    // Progress Computation & DOM Mutation Logic
    const computeAndUpdateProgress = () => {
      if (!targetNode) return;

      scheduleRead(() => {
        const p = getScrollProgress(scrollContainer, axis);
        
        if (!hasNative) {
          scheduleWrite(() => {
            targetNode.style.setProperty('--scroll-progress', p.toFixed(4));
          });
        }

        if (trackProgress) {
          if (Math.abs(lastProgressRef.current - p) > 0.001) {
            lastProgressRef.current = p;
            setProgress(p);
          }
        }
      });
    };

    // Subscriptions to Global Engine
    const unsubs: (() => void)[] = [];
    let rafId: number | undefined;

    // If native AND we don't track progress, we don't need any listeners!
    if (!hasNative || trackProgress) {
      unsubs.push(ScrollEngine.subscribeScroll(scrollContainer, computeAndUpdateProgress));
      
      // Fallback needs resize listener to recalculate scroll ranges
      if (!hasNative) {
        unsubs.push(ScrollEngine.subscribeResize(scrollContainer, computeAndUpdateProgress));
        unsubs.push(ScrollEngine.subscribeResize(targetNode, computeAndUpdateProgress));
      }
      
      rafId = requestAnimationFrame(computeAndUpdateProgress);
    }

    return () => {
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      unsubs.forEach(unsub => unsub());
    };
  }, [containerNode, targetNode, axis, source, trackProgress]);

  const containerStyle = useMemo<React.CSSProperties>(() => {
    if (!supportsScrollTimeline()) return {};
    return {
      scrollTimelineName: uniqueTimelineName,
      scrollTimelineAxis: axis,
    } as any;
  }, [uniqueTimelineName, axis]);

  const targetStyle = useMemo<React.CSSProperties>(() => {
    if (!supportsScrollTimeline()) {
      return {
        animationPlayState: 'paused',
        animationDelay: 'calc(var(--scroll-progress, 0) * -1s)',
        animationDuration: '1s',
        animationFillMode: 'both',
      } as any;
    }

    if (source === 'nearest') return { animationTimeline: `scroll(nearest ${axis})` } as any;
    if (source === 'root') return { animationTimeline: `scroll(root ${axis})` } as any;
    return { animationTimeline: uniqueTimelineName } as any;
  }, [source, axis, uniqueTimelineName]);

  return { containerRef, targetRef, containerStyle, targetStyle, progress, timeline };
};
