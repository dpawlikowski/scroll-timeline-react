import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useScrollTimeline } from '../hooks/useScrollTimeline';
import * as support from '../utils/support';

// ─── Helpers ────────────────────────────────────────────────────────────────

function forceNative(enabled: boolean) {
  vi.spyOn(support, 'supportsScrollTimeline').mockReturnValue(enabled);
}

// ─── useScrollTimeline ───────────────────────────────────────────────────────

describe('useScrollTimeline', () => {
  beforeEach(() => {
    // Default: native not supported → fallback mode
    delete (window as any).__FORCE_SCROLL_TIMELINE_FALLBACK__;
    delete (window as any).ScrollTimeline;
    // Ensure CSS.supports returns false so supportsScrollTimeline() → false
    Object.defineProperty(window, 'CSS', {
      value: { supports: vi.fn().mockReturnValue(false) },
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  // ── Initial state ────────────────────────────────────────────────────────

  it('returns progress: 0 initially', () => {
    const { result } = renderHook(() => useScrollTimeline());
    expect(result.current.progress).toBe(0);
  });

  it('timeline is null initially before any element is attached', () => {
    const { result } = renderHook(() => useScrollTimeline());
    expect(result.current.timeline).toBeNull();
  });

  // ── containerStyle ───────────────────────────────────────────────────────

  it('containerStyle returns empty object when native is NOT supported (fallback)', () => {
    forceNative(false);
    const { result } = renderHook(() => useScrollTimeline());
    expect(result.current.containerStyle).toEqual({});
  });

  it('containerStyle returns scroll-timeline CSS props when native IS supported', () => {
    forceNative(true);
    const { result } = renderHook(() => useScrollTimeline({ axis: 'block' }));
    const style = result.current.containerStyle as Record<string, string>;
    // Should contain scroll-timeline-axis
    const hasAxis =
      'scrollTimelineAxis' in style ||
      'scroll-timeline-axis' in style;
    expect(hasAxis).toBe(true);
  });

  // ── targetStyle ──────────────────────────────────────────────────────────

  it('targetStyle contains animation-play-state: paused when native is NOT supported', () => {
    forceNative(false);
    const { result } = renderHook(() => useScrollTimeline());
    const style = result.current.targetStyle as Record<string, string>;
    const playState = style['animationPlayState'] ?? style['animation-play-state'];
    expect(playState).toBe('paused');
  });

  it('targetStyle contains animation-timeline when native IS supported (nearest source)', () => {
    forceNative(true);
    const { result } = renderHook(() => useScrollTimeline({ source: 'nearest', axis: 'block' }));
    const style = result.current.targetStyle as Record<string, string>;
    const timeline = style['animationTimeline'] ?? style['animation-timeline'];
    expect(timeline).toContain('scroll(');
  });

  it('targetStyle contains animation-timeline when native IS supported (root source)', () => {
    forceNative(true);
    const { result } = renderHook(() => useScrollTimeline({ source: 'root', axis: 'block' }));
    const style = result.current.targetStyle as Record<string, string>;
    const timeline = style['animationTimeline'] ?? style['animation-timeline'];
    expect(timeline).toContain('scroll(root');
  });

  // ── Cleanup ──────────────────────────────────────────────────────────────

  it('cleans up scroll listeners on unmount', () => {
    forceNative(false);
    const removeSpy = vi.spyOn(window, 'removeEventListener');

    const { result, unmount } = renderHook(() =>
      useScrollTimeline({ source: 'nearest', trackProgress: true })
    );

    // Attach a target node so the effect runs
    const el = document.createElement('div');
    document.body.appendChild(el);
    act(() => {
      result.current.targetRef(el);
    });

    unmount();
    // removeEventListener should have been called at least once
    expect(removeSpy).toHaveBeenCalled();
  });
});
