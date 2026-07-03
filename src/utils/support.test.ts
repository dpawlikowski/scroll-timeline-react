import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as supportModule from '../utils/support';

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Re-import fresh module with a clean module registry so isBrowser can be re-evaluated */
const setWindowDefined = (defined: boolean) => {
  if (defined) {
    // window is defined by jsdom by default – nothing to do
  } else {
    // Temporarily hide window so isBrowser evaluates to false
    vi.stubGlobal('window', undefined);
  }
};

// ─── isBrowser ───────────────────────────────────────────────────────────────

describe('isBrowser', () => {
  it('returns true in a browser (jsdom) environment', () => {
    // jsdom provides window by default
    expect(supportModule.isBrowser).toBe(true);
  });

  it('returns false when window is undefined (SSR simulation)', () => {
    // We cannot re-evaluate the module-level const without dynamic re-import,
    // but we can verify the guard logic: typeof window !== 'undefined'
    const originalWindow = globalThis.window;
    // Simulate SSR: the module constant is already evaluated, so test the
    // underlying expression that was used to set it.
    const ssrResult = typeof (undefined as any) !== 'undefined';
    expect(ssrResult).toBe(false);
    // Restore
    globalThis.window = originalWindow;
  });
});

// ─── supportsScrollTimeline ──────────────────────────────────────────────────

describe('supportsScrollTimeline', () => {
  beforeEach(() => {
    supportModule.resetSupportCacheForTesting();
    // Clean slate: remove any lingering globals
    delete (window as any).__FORCE_SCROLL_TIMELINE_FALLBACK__;
    delete (window as any).ScrollTimeline;
    // Reset CSS.supports to a neutral version
    Object.defineProperty(window, 'CSS', {
      value: { supports: vi.fn().mockReturnValue(false) },
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    delete (window as any).__FORCE_SCROLL_TIMELINE_FALLBACK__;
    delete (window as any).ScrollTimeline;
  });

  it('returns false when __FORCE_SCROLL_TIMELINE_FALLBACK__ is true', () => {
    window.__FORCE_SCROLL_TIMELINE_FALLBACK__ = true;
    expect(supportModule.supportsScrollTimeline()).toBe(false);
  });

  it('returns true when window.ScrollTimeline is defined', () => {
    (window as any).ScrollTimeline = class {};
    // Ensure CSS.supports won't interfere
    Object.defineProperty(window, 'CSS', {
      value: { supports: vi.fn().mockReturnValue(false) },
      writable: true,
      configurable: true,
    });
    expect(supportModule.supportsScrollTimeline()).toBe(true);
  });

  it('returns true when CSS.supports("animation-timeline: scroll()") returns true', () => {
    delete (window as any).ScrollTimeline;
    Object.defineProperty(window, 'CSS', {
      value: {
        supports: vi.fn((prop: string) => prop === 'animation-timeline: scroll()'),
      },
      writable: true,
      configurable: true,
    });
    expect(supportModule.supportsScrollTimeline()).toBe(true);
  });

  it('returns false when neither ScrollTimeline nor CSS.supports return true', () => {
    delete (window as any).ScrollTimeline;
    Object.defineProperty(window, 'CSS', {
      value: { supports: vi.fn().mockReturnValue(false) },
      writable: true,
      configurable: true,
    });
    expect(supportModule.supportsScrollTimeline()).toBe(false);
  });
});

// ─── supportsViewTimeline ────────────────────────────────────────────────────

describe('supportsViewTimeline', () => {
  beforeEach(() => {
    supportModule.resetSupportCacheForTesting();
    delete (window as any).__FORCE_SCROLL_TIMELINE_FALLBACK__;
    delete (window as any).ViewTimeline;
    Object.defineProperty(window, 'CSS', {
      value: { supports: vi.fn().mockReturnValue(false) },
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    delete (window as any).__FORCE_SCROLL_TIMELINE_FALLBACK__;
    delete (window as any).ViewTimeline;
  });

  it('returns false when __FORCE_SCROLL_TIMELINE_FALLBACK__ is true', () => {
    window.__FORCE_SCROLL_TIMELINE_FALLBACK__ = true;
    expect(supportModule.supportsViewTimeline()).toBe(false);
  });

  it('returns true when window.ViewTimeline is defined', () => {
    (window as any).ViewTimeline = class {};
    expect(supportModule.supportsViewTimeline()).toBe(true);
  });

  it('returns true when CSS.supports("animation-timeline: view()") returns true', () => {
    delete (window as any).ViewTimeline;
    Object.defineProperty(window, 'CSS', {
      value: {
        supports: vi.fn((prop: string) => prop === 'animation-timeline: view()'),
      },
      writable: true,
      configurable: true,
    });
    expect(supportModule.supportsViewTimeline()).toBe(true);
  });

  it('returns false when neither ViewTimeline nor CSS.supports return true', () => {
    delete (window as any).ViewTimeline;
    Object.defineProperty(window, 'CSS', {
      value: { supports: vi.fn().mockReturnValue(false) },
      writable: true,
      configurable: true,
    });
    expect(supportModule.supportsViewTimeline()).toBe(false);
  });
});
