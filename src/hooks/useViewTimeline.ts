import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { supportsViewTimeline } from '../utils/support';
import { getScrollParent, getViewProgress } from '../utils/scroll';
import { scheduleRead, scheduleWrite } from '../utils/batcher';
import { ScrollEngine } from '../utils/engine';
import { getViewTimelineConstructor } from '../utils/nativeTimeline';

export interface ViewTimelineOptions {
  axis?: 'block' | 'inline' | 'x' | 'y';
  inset?: string;
  trackProgress?: boolean;
}

export interface ViewTimelineResult {
  ref: React.RefCallback<HTMLElement>;
  style: React.CSSProperties;
  subjectStyle: React.CSSProperties;
  targetStyle: React.CSSProperties;
  progress: number;
  timeline: AnimationTimeline | null;
}

export const useViewTimeline = (options: ViewTimelineOptions = {}): ViewTimelineResult => {
  const { axis = 'block', inset = 'none', trackProgress = false } = options;

  const [subjectNode, setSubjectNode] = useState<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const lastProgressRef = useRef(0);
  const [timeline, setTimeline] = useState<AnimationTimeline | null>(null);

  const ref = useCallback((node: HTMLElement | null) => setSubjectNode(node), []);

  const uniqueTimelineName = useMemo(
    () => `--view-timeline-${Math.random().toString(36).substring(2, 9)}`,
    []
  );

  useEffect(() => {
    if (!subjectNode) return;

    const hasNative = supportsViewTimeline();
    const scrollParent = getScrollParent(subjectNode);
    const scrollContainer = scrollParent === window ? window : scrollParent;

    const ViewTimelineCtor = getViewTimelineConstructor();
    if (hasNative && ViewTimelineCtor) {
      try {
        setTimeline(new ViewTimelineCtor({ subject: subjectNode, axis, inset }));
      } catch {
        // Fallback silently if the native implementation fails
      }
    }

    let isListening = false;
    let observer: IntersectionObserver | null = null;
    let unsubscribeScroll: (() => void) | null = null;

    const computeAndUpdateProgress = () => {
      scheduleRead(() => {
        const p = getViewProgress(subjectNode, scrollParent, axis, inset);
        
        if (!hasNative) {
          scheduleWrite(() => {
            subjectNode.style.setProperty('--view-progress', p.toFixed(4));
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

    const attachScroll = () => {
      if (!isListening) {
        unsubscribeScroll = ScrollEngine.subscribeScroll(scrollContainer, computeAndUpdateProgress);
        isListening = true;
      }
      computeAndUpdateProgress();
    };

    const detachScroll = () => {
      if (isListening && unsubscribeScroll) {
        unsubscribeScroll();
        unsubscribeScroll = null;
        isListening = false;
      }
    };

    const unsubs: (() => void)[] = [];
    let rafId: number | undefined;

    if (!hasNative || trackProgress) {
      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) attachScroll();
            else detachScroll();
          },
          { 
            root: scrollParent === window ? null : (scrollParent as HTMLElement),
            rootMargin: '150%'
          }
        );
        observer.observe(subjectNode);
      } else {
        attachScroll();
      }

      if (!hasNative) {
        unsubs.push(ScrollEngine.subscribeResize(scrollContainer, computeAndUpdateProgress));
        unsubs.push(ScrollEngine.subscribeResize(subjectNode, computeAndUpdateProgress));
      }

      rafId = requestAnimationFrame(computeAndUpdateProgress);
    }

    return () => {
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      observer?.disconnect();
      detachScroll();
      unsubs.forEach(unsub => unsub());
    };
  }, [subjectNode, axis, inset, trackProgress]);

  const style = useMemo<React.CSSProperties>(() => {
    if (!supportsViewTimeline()) {
      return {
        animationPlayState: 'paused',
        animationDelay: 'calc(var(--view-progress, 0) * -1s)',
        animationDuration: '1s',
        animationFillMode: 'both',
      } as any;
    }
    return { animationTimeline: `view(${axis})`, viewTimelineInset: inset } as any;
  }, [axis, inset]);

  const subjectStyle = useMemo<React.CSSProperties>(() => {
    if (!supportsViewTimeline()) return {};
    return { viewTimelineName: uniqueTimelineName, viewTimelineAxis: axis } as any;
  }, [uniqueTimelineName, axis]);

  const targetStyle = useMemo<React.CSSProperties>(() => {
    if (!supportsViewTimeline()) {
      return {
        animationPlayState: 'paused',
        animationDelay: 'calc(var(--view-progress, 0) * -1s)',
        animationDuration: '1s',
        animationFillMode: 'both',
      } as any;
    }
    return { animationTimeline: uniqueTimelineName } as any;
  }, [uniqueTimelineName]);

  return { ref, style, subjectStyle, targetStyle, progress, timeline };
};
