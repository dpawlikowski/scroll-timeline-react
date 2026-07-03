import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { getScrollParent, getScrollProgress, parseInset, getViewProgress } from '../utils/scroll';

// ─── Helpers ────────────────────────────────────────────────────────────────

/**
 * Create a real HTMLElement and configure computed styles + scroll geometry
 * without needing a browser layout engine.
 */
function makeEl(
  opts: {
    overflowY?: string;
    overflowX?: string;
    scrollHeight?: number;
    clientHeight?: number;
    scrollWidth?: number;
    clientWidth?: number;
    scrollTop?: number;
    scrollLeft?: number;
    parent?: HTMLElement;
  } = {}
): HTMLElement {
  const el = document.createElement('div');
  document.body.appendChild(opts.parent ?? el);

  // Override computed style
  vi.spyOn(window, 'getComputedStyle').mockImplementation((node) => {
    if (node === el) {
      return {
        overflowY: opts.overflowY ?? 'visible',
        overflowX: opts.overflowX ?? 'visible',
      } as CSSStyleDeclaration;
    }
    // For all other nodes fall through to the real implementation
    return {
      overflowY: 'visible',
      overflowX: 'visible',
    } as CSSStyleDeclaration;
  });

  // Override read-only scroll geometry via Object.defineProperty
  Object.defineProperty(el, 'scrollHeight', { value: opts.scrollHeight ?? 100, configurable: true });
  Object.defineProperty(el, 'clientHeight', { value: opts.clientHeight ?? 100, configurable: true });
  Object.defineProperty(el, 'scrollWidth', { value: opts.scrollWidth ?? 100, configurable: true });
  Object.defineProperty(el, 'clientWidth', { value: opts.clientWidth ?? 100, configurable: true });
  Object.defineProperty(el, 'scrollTop', { value: opts.scrollTop ?? 0, configurable: true });
  Object.defineProperty(el, 'scrollLeft', { value: opts.scrollLeft ?? 0, configurable: true });

  return el;
}

// ─── getScrollParent ────────────────────────────────────────────────────────

describe('getScrollParent', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('returns window for null input', () => {
    expect(getScrollParent(null)).toBe(window);
  });

  it('returns window for document.body', () => {
    expect(getScrollParent(document.body)).toBe(window);
  });

  it('returns the element itself when it has overflow:scroll and scrollable content', () => {
    const el = document.createElement('div');
    document.body.appendChild(el);

    vi.spyOn(window, 'getComputedStyle').mockImplementation((node) => {
      if (node === el) {
        return { overflowY: 'scroll', overflowX: 'visible' } as CSSStyleDeclaration;
      }
      return { overflowY: 'visible', overflowX: 'visible' } as CSSStyleDeclaration;
    });

    // scrollHeight > clientHeight → has scrollable content
    Object.defineProperty(el, 'scrollHeight', { value: 500, configurable: true });
    Object.defineProperty(el, 'clientHeight', { value: 200, configurable: true });
    Object.defineProperty(el, 'scrollWidth', { value: 100, configurable: true });
    Object.defineProperty(el, 'clientWidth', { value: 100, configurable: true });

    expect(getScrollParent(el)).toBe(el);
  });

  it('traverses ancestors to find the scroll parent', () => {
    // grandparent → parent → child; grandparent is scrollable
    const grandparent = document.createElement('div');
    const parent = document.createElement('div');
    const child = document.createElement('div');

    grandparent.appendChild(parent);
    parent.appendChild(child);
    document.body.appendChild(grandparent);

    vi.spyOn(window, 'getComputedStyle').mockImplementation((node) => {
      if (node === grandparent) {
        return { overflowY: 'auto', overflowX: 'visible' } as CSSStyleDeclaration;
      }
      return { overflowY: 'visible', overflowX: 'visible' } as CSSStyleDeclaration;
    });

    Object.defineProperty(grandparent, 'scrollHeight', { value: 600, configurable: true });
    Object.defineProperty(grandparent, 'clientHeight', { value: 300, configurable: true });
    Object.defineProperty(grandparent, 'scrollWidth', { value: 100, configurable: true });
    Object.defineProperty(grandparent, 'clientWidth', { value: 100, configurable: true });
    // parent and child: not scrollable
    for (const node of [parent, child]) {
      Object.defineProperty(node, 'scrollHeight', { value: 100, configurable: true });
      Object.defineProperty(node, 'clientHeight', { value: 100, configurable: true });
      Object.defineProperty(node, 'scrollWidth', { value: 100, configurable: true });
      Object.defineProperty(node, 'clientWidth', { value: 100, configurable: true });
    }

    expect(getScrollParent(child)).toBe(grandparent);
  });
});

// ─── getScrollProgress ──────────────────────────────────────────────────────

describe('getScrollProgress', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 0 when there is no scrollable range (block axis)', () => {
    const el = document.createElement('div');
    Object.defineProperty(el, 'scrollHeight', { value: 100, configurable: true });
    Object.defineProperty(el, 'clientHeight', { value: 100, configurable: true });
    Object.defineProperty(el, 'scrollTop', { value: 0, configurable: true });
    Object.defineProperty(el, 'scrollWidth', { value: 100, configurable: true });
    Object.defineProperty(el, 'clientWidth', { value: 100, configurable: true });

    expect(getScrollProgress(el, 'block')).toBe(0);
  });

  it('returns correct progress at mid-scroll for window (block axis)', () => {
    // scrollY = 500, scrollHeight = 2000, innerHeight = 1000 → range = 1000 → progress = 0.5
    Object.defineProperty(window, 'scrollY', { value: 500, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: 1000, configurable: true });
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, configurable: true });

    const result = getScrollProgress(window, 'block');
    expect(result).toBeCloseTo(0.5, 5);
  });

  it('works for the inline (x) axis', () => {
    const el = document.createElement('div');
    Object.defineProperty(el, 'scrollWidth', { value: 400, configurable: true });
    Object.defineProperty(el, 'clientWidth', { value: 200, configurable: true });
    Object.defineProperty(el, 'scrollLeft', { value: 100, configurable: true });
    Object.defineProperty(el, 'scrollHeight', { value: 100, configurable: true });
    Object.defineProperty(el, 'clientHeight', { value: 100, configurable: true });

    // range = 400 - 200 = 200; scrollLeft = 100 → 0.5
    expect(getScrollProgress(el, 'inline')).toBeCloseTo(0.5, 5);
  });

  it('works for the y axis alias', () => {
    const el = document.createElement('div');
    Object.defineProperty(el, 'scrollHeight', { value: 300, configurable: true });
    Object.defineProperty(el, 'clientHeight', { value: 100, configurable: true });
    Object.defineProperty(el, 'scrollTop', { value: 200, configurable: true });
    Object.defineProperty(el, 'scrollWidth', { value: 100, configurable: true });
    Object.defineProperty(el, 'clientWidth', { value: 100, configurable: true });

    // range = 200; scrollTop = 200 → 1.0
    expect(getScrollProgress(el, 'y')).toBeCloseTo(1.0, 5);
  });
});

// ─── parseInset ─────────────────────────────────────────────────────────────

describe('parseInset', () => {
  it('returns {start: 0, end: 0} for "none"', () => {
    expect(parseInset('none', 1000)).toEqual({ start: 0, end: 0 });
  });

  it('returns {start: 0, end: 0} for undefined', () => {
    expect(parseInset(undefined, 1000)).toEqual({ start: 0, end: 0 });
  });

  it('parses "10px" as {start: 10, end: 10}', () => {
    expect(parseInset('10px', 1000)).toEqual({ start: 10, end: 10 });
  });

  it('parses "10% 20px" correctly using viewportSize=1000', () => {
    // 10% of 1000 = 100; 20px = 20
    expect(parseInset('10% 20px', 1000)).toEqual({ start: 100, end: 20 });
  });

  it('parses two values "10px 20px" as {start: 10, end: 20}', () => {
    expect(parseInset('10px 20px', 1000)).toEqual({ start: 10, end: 20 });
  });

  it('parses percentage single value "50%" correctly', () => {
    expect(parseInset('50%', 200)).toEqual({ start: 100, end: 100 });
  });
});

// ─── getViewProgress ────────────────────────────────────────────────────────

describe('getViewProgress', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  /**
   * Helper: mock getBoundingClientRect for a subject element.
   * viewportHeight is window.innerHeight.
   */
  function mockSubject(subjectRect: { top: number; height: number }) {
    const subject = document.createElement('div');
    subject.getBoundingClientRect = vi.fn(() => ({
      top: subjectRect.top,
      bottom: subjectRect.top + subjectRect.height,
      left: 0,
      right: 50,
      width: 50,
      height: subjectRect.height,
      x: 0,
      y: subjectRect.top,
      toJSON: () => {},
    }));
    Object.defineProperty(window, 'innerHeight', { value: 600, configurable: true });
    Object.defineProperty(window, 'innerWidth', { value: 800, configurable: true });
    return subject;
  }

  it('returns 0 when element is below viewport (not yet entered)', () => {
    // Element starts at top=700, below viewport of 600 → progress = 0
    const subject = mockSubject({ top: 700, height: 100 });
    const result = getViewProgress(subject, window, 'block');
    expect(result).toBe(0);
  });

  it('returns 1 when element has fully passed through the viewport', () => {
    // Element ends above viewport: top = -200, height = 100 → bottom = -100 → fully scrolled past
    const subject = mockSubject({ top: -200, height: 100 });
    const result = getViewProgress(subject, window, 'block');
    expect(result).toBe(1);
  });

  it('returns ~0.5 when element is centered in the viewport', () => {
    // Viewport = 600; elementSize = 100; elementPos = 250 (centred roughly)
    // startThreshold = 600; endThreshold = -100; range = 700
    // progress = (600 - 250) / 700 ≈ 0.5
    const subject = mockSubject({ top: 250, height: 100 });
    const result = getViewProgress(subject, window, 'block');
    expect(result).toBeGreaterThan(0.4);
    expect(result).toBeLessThan(0.6);
  });
});
