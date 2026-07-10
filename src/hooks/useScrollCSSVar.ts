import { useCallback, useEffect, useState } from 'react';
import { getScrollParent, getViewProgress } from '../utils/scroll';
import { scheduleRead, scheduleWrite } from '../utils/batcher';
import { ScrollEngine } from '../utils/engine';

export interface ScrollCSSVarOptions {
  /**
   * Name of the CSS custom property to set (without the `--` prefix).
   * The element will receive `--{name}: <0..1>` as scroll progresses.
   * @default 'scroll-progress'
   */
  name?: string;

  /**
   * Viewport inset (same as `useViewTimeline`).
   * @default 'none'
   */
  inset?: string;

  /**
   * Axis to track.
   * @default 'block'
   */
  axis?: 'block' | 'inline';
}

/**
 * Sets a CSS custom property on an element based on its scroll/view progress.
 *
 * This is the ultimate bridge between JavaScript scroll tracking and pure CSS animations.
 * You can use this variable in ANY CSS property — including pseudo-elements (`::before`, `::after`),
 * gradients, clip-paths, box-shadows, and more.
 *
 * The browser natively inherits CSS custom properties to pseudo-elements,
 * so `--scroll-progress` set on the parent is automatically available in `::before` and `::after`.
 *
 * @example
 * ```tsx
 * // In React:
 * const { ref } = useScrollCSSVar({ name: 'reveal' });
 *
 * // In CSS:
 * // .card { --reveal: 0; }
 * // .card::after {
 * //   content: '';
 * //   width: calc(var(--reveal) * 100%);
 * //   background: linear-gradient(90deg, blue, purple);
 * // }
 * ```
 *
 * @example
 * ```tsx
 * // Clip-path reveal driven by scroll:
 * // .hero {
 * //   clip-path: inset(0 calc((1 - var(--clip)) * 100%) 0 0);
 * // }
 * const { ref } = useScrollCSSVar({ name: 'clip' });
 * ```
 */
export function useScrollCSSVar(options: ScrollCSSVarOptions = {}) {
  const { name = 'scroll-progress', inset = 'none', axis = 'block' } = options;
  const [node, setNode] = useState<HTMLElement | null>(null);
  const varName = `--${name}`;

  const ref = useCallback((el: HTMLElement | null) => setNode(el), []);

  useEffect(() => {
    if (!node || typeof window === 'undefined') return;

    const scrollParent = getScrollParent(node);
    const scrollContainer = scrollParent === window ? window : scrollParent;

    let isListening = false;
    let observer: IntersectionObserver | null = null;
    let unsubScroll: (() => void) | null = null;

    const update = () => {
      scheduleRead(() => {
        const p = getViewProgress(node, scrollParent, axis, inset);
        scheduleWrite(() => {
          node.style.setProperty(varName, p.toFixed(4));
        });
      });
    };

    const attach = () => {
      if (!isListening) {
        unsubScroll = ScrollEngine.subscribeScroll(scrollContainer, update);
        isListening = true;
      }
      update();
    };

    const detach = () => {
      if (isListening && unsubScroll) {
        unsubScroll();
        unsubScroll = null;
        isListening = false;
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) attach();
          else detach();
        },
        { rootMargin: '100%' }
      );
      observer.observe(node);
    } else {
      attach();
    }

    const unsubResize = ScrollEngine.subscribeResize(scrollContainer, update);
    requestAnimationFrame(update);

    return () => {
      observer?.disconnect();
      detach();
      unsubResize();
    };
  }, [node, name, inset, axis, varName]);

  return { ref };
}
