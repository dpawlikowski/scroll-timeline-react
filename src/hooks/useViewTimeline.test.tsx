import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useViewTimeline } from '../hooks/useViewTimeline';
import * as support from '../utils/support';

// ─── Helpers ────────────────────────────────────────────────────────────────

function forceNative(enabled: boolean) {
  vi.spyOn(support, 'supportsViewTimeline').mockReturnValue(enabled);
}

// ─── useViewTimeline ─────────────────────────────────────────────────────────

describe('useViewTimeline', () => {
  beforeEach(() => {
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
    document.body.innerHTML = '';
  });

  // ── Initial state ────────────────────────────────────────────────────────

  it('returns progress: 0 initially', () => {
    const { result } = renderHook(() => useViewTimeline());
    expect(result.current.progress).toBe(0);
  });

  // ── style (anonymous timeline, single element) ───────────────────────────

  it('style contains animation-timeline and view-timeline-inset in native mode', () => {
    forceNative(true);
    const { result } = renderHook(() => useViewTimeline({ axis: 'block', inset: 'none' }));
    const style = result.current.style as Record<string, string>;

    const timeline = style['animationTimeline'] ?? style['animation-timeline'];
    expect(timeline).toContain('view(');

    const inset = style['viewTimelineInset'] ?? style['view-timeline-inset'];
    expect(inset).toBe('none');
  });

  it('style contains animation-play-state: paused in fallback mode', () => {
    forceNative(false);
    const { result } = renderHook(() => useViewTimeline());
    const style = result.current.style as Record<string, string>;

    const playState = style['animationPlayState'] ?? style['animation-play-state'];
    expect(playState).toBe('paused');
  });

  // ── subjectStyle (parent container, defines named timeline) ──────────────

  it('subjectStyle contains view-timeline-name when native is supported', () => {
    forceNative(true);
    const { result } = renderHook(() => useViewTimeline());
    const style = result.current.subjectStyle as Record<string, string>;

    const name = style['viewTimelineName'] ?? style['--view-timeline-name'];
    expect(name).toBeTruthy();
    expect(name).toMatch(/^--view-timeline-/);
  });

  it('subjectStyle returns empty object when native is NOT supported', () => {
    forceNative(false);
    const { result } = renderHook(() => useViewTimeline());
    expect(result.current.subjectStyle).toEqual({});
  });

  // ── targetStyle (child element, links to named timeline) ─────────────────

  it('targetStyle contains animation-timeline referencing the subject named timeline in native mode', () => {
    forceNative(true);
    const { result } = renderHook(() => useViewTimeline());

    const subjectStyle = result.current.subjectStyle as Record<string, string>;
    const targetStyle = result.current.targetStyle as Record<string, string>;

    // Both subjectStyle and targetStyle should reference the same generated name
    const timelineName = subjectStyle['viewTimelineName'] ?? subjectStyle['--view-timeline-name'];
    const targetTimeline = targetStyle['animationTimeline'] ?? targetStyle['animation-timeline'];

    expect(targetTimeline).toBe(timelineName);
  });

  it('targetStyle contains animation-play-state: paused in fallback mode', () => {
    forceNative(false);
    const { result } = renderHook(() => useViewTimeline());
    const style = result.current.targetStyle as Record<string, string>;

    const playState = style['animationPlayState'] ?? style['animation-play-state'];
    expect(playState).toBe('paused');
  });
});
