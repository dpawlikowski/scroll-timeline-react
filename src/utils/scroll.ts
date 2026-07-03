/**
 * @module scroll
 * Low-level math utilities for computing scroll and view-based animation progress.
 * These are exported for advanced consumers who need raw progress values outside of a hook.
 */

/**
 * Traverses the DOM tree upwards from `node` to find the nearest ancestor element
 * that is scrollable (i.e., has `overflow: auto | scroll` AND scrollable content).
 * Falls back to `window` if no scrollable ancestor is found.
 *
 * @param node - The starting element from which to search upward.
 * @returns The nearest scrollable ancestor, or `window` if none exists.
 */
export const getScrollParent = (node: HTMLElement | null): HTMLElement | Window => {
  if (node == null) return window;
  if (node === document.body || node === document.documentElement) return window;

  const { overflowY, overflowX } = window.getComputedStyle(node);
  const isScrollableY = overflowY === 'auto' || overflowY === 'scroll';
  const isScrollableX = overflowX === 'auto' || overflowX === 'scroll';

  if (isScrollableY || isScrollableX) {
    const hasScrollableContent =
      node.scrollHeight > node.clientHeight || node.scrollWidth > node.clientWidth;
    if (hasScrollableContent) return node;
  }

  return getScrollParent(node.parentElement);
};

/**
 * Calculates the current scroll progress of a container as a value between 0 and 1.
 *
 * - `0` means the container is scrolled to the very beginning.
 * - `1` means the container is scrolled to the very end.
 *
 * Mirrors the semantics of `scroll(nearest block)` / `scroll(nearest inline)`.
 *
 * @param container - The scroll container to measure, or `window` for the page.
 * @param axis - The scroll axis to measure. `'block'`/`'y'` = vertical, `'inline'`/`'x'` = horizontal.
 * @returns A clamped number in the range [0, 1].
 */
export const getScrollProgress = (
  container: HTMLElement | Window,
  axis: 'block' | 'inline' | 'x' | 'y' = 'block'
): number => {
  const isWindow = container === window;
  const docEl = document.documentElement;
  const isHorizontal = axis === 'inline' || axis === 'x';

  let scrollPos = 0;
  let scrollSize = 0;
  let clientSize = 0;

  if (isWindow) {
    scrollPos = isHorizontal ? (window.scrollX || docEl.scrollLeft) : (window.scrollY || docEl.scrollTop);
    scrollSize = isHorizontal ? docEl.scrollWidth : docEl.scrollHeight;
    clientSize = isHorizontal ? window.innerWidth : window.innerHeight;
  } else {
    const el = container as HTMLElement;
    scrollPos = isHorizontal ? el.scrollLeft : el.scrollTop;
    scrollSize = isHorizontal ? el.scrollWidth : el.scrollHeight;
    clientSize = isHorizontal ? el.clientWidth : el.clientHeight;
  }

  const range = scrollSize - clientSize;
  if (range <= 0) return 0;
  return Math.max(0, Math.min(1, scrollPos / range));
};

/**
 * Parses a CSS inset shorthand string (e.g. `'10px'`, `'10% 20px'`, `'none'`) into
 * concrete pixel values relative to a given viewport dimension.
 *
 * Supports:
 * - `'none'` → `{ start: 0, end: 0 }`
 * - Single value `'10px'` → `{ start: 10, end: 10 }`
 * - Single percent `'10%'` → `{ start: viewport * 0.1, end: viewport * 0.1 }`
 * - Two values `'10px 20%'` → `{ start: 10, end: viewport * 0.2 }`
 *
 * @param insetStr - A CSS inset shorthand string, or `undefined`.
 * @param viewportSize - The size (px) of the scrollport along the measured axis.
 * @returns An object with `start` and `end` offsets in pixels.
 */
export const parseInset = (
  insetStr: string | undefined,
  viewportSize: number
): { start: number; end: number } => {
  if (!insetStr || insetStr === 'none') return { start: 0, end: 0 };

  const parseValue = (val: string): number => {
    const trimmed = val.trim();
    if (trimmed.endsWith('%')) return (parseFloat(trimmed) / 100) * viewportSize;
    if (trimmed.endsWith('px')) return parseFloat(trimmed);
    return parseFloat(trimmed) || 0;
  };

  const parts = insetStr.trim().split(/\s+/);
  const startVal = parseValue(parts[0]);
  const endVal = parts.length >= 2 ? parseValue(parts[1]) : startVal;

  return { start: startVal, end: endVal };
};

/**
 * Calculates how far a subject element has progressed through its scroll container's viewport.
 *
 * Progress semantics mirror the CSS `view()` timeline:
 * - `0` = the element's leading edge just entered the scrollport's trailing edge.
 * - `1` = the element's trailing edge just exited the scrollport's leading edge.
 *
 * @param subject - The element whose visibility is being tracked.
 * @param container - The scroll container (scrollport), or `window`.
 * @param axis - The scroll axis. `'block'`/`'y'` = vertical, `'inline'`/`'x'` = horizontal.
 * @param inset - Optional CSS inset shorthand to shrink the effective scrollport.
 * @returns A clamped number in the range [0, 1].
 */
export const getViewProgress = (
  subject: HTMLElement,
  container: HTMLElement | Window,
  axis: 'block' | 'inline' | 'x' | 'y' = 'block',
  inset?: string
): number => {
  const isWindow = container === window;
  const subjectRect = subject.getBoundingClientRect();
  const isHorizontal = axis === 'inline' || axis === 'x';

  let viewportSize = 0;
  let elementPos = 0;
  let elementSize = 0;

  if (isWindow) {
    viewportSize = isHorizontal ? window.innerWidth : window.innerHeight;
    elementPos = isHorizontal ? subjectRect.left : subjectRect.top;
    elementSize = isHorizontal ? subjectRect.width : subjectRect.height;
  } else {
    const containerEl = container as HTMLElement;
    const containerRect = containerEl.getBoundingClientRect();
    viewportSize = isHorizontal ? containerEl.clientWidth : containerEl.clientHeight;
    elementPos = isHorizontal
      ? subjectRect.left - containerRect.left
      : subjectRect.top - containerRect.top;
    elementSize = isHorizontal ? subjectRect.width : subjectRect.height;
  }

  const { start: startInset, end: endInset } = parseInset(inset, viewportSize);

  // Mirrors the CSS scroll-timeline range:
  // animation starts when the element enters from the end (scrollport - endInset)
  // animation ends when the element exits from the start (startInset - elementSize)
  const startThreshold = viewportSize - endInset;
  const endThreshold = startInset - elementSize;

  const range = startThreshold - endThreshold;
  if (range <= 0) return 0;

  return Math.max(0, Math.min(1, (startThreshold - elementPos) / range));
};
