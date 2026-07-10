import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useScrollEvent } from './useScrollEvent';

describe('useScrollEvent', () => {
  it('fires onEnter when progress crosses threshold going forward', () => {
    const onEnter = vi.fn();
    const events = [{ at: 0.5, onEnter }];

    const { rerender } = renderHook(
      ({ progress }) => useScrollEvent(progress, events),
      { initialProps: { progress: 0.4 } }
    );

    expect(onEnter).not.toHaveBeenCalled();

    rerender({ progress: 0.6 });
    expect(onEnter).toHaveBeenCalledTimes(1);
  });

  it('fires onLeave when progress crosses threshold going backward', () => {
    const onLeave = vi.fn();
    const events = [{ at: 0.5, onLeave }];

    const { rerender } = renderHook(
      ({ progress }) => useScrollEvent(progress, events),
      { initialProps: { progress: 0.6 } }
    );

    rerender({ progress: 0.4 });
    expect(onLeave).toHaveBeenCalledTimes(1);
  });

  it('respects once: true — fires onEnter only the first time', () => {
    const onEnter = vi.fn();
    const events = [{ at: 0.5, onEnter, once: true }];

    const { rerender } = renderHook(
      ({ progress }) => useScrollEvent(progress, events),
      { initialProps: { progress: 0.3 } }
    );

    // Cross forward
    rerender({ progress: 0.6 });
    expect(onEnter).toHaveBeenCalledTimes(1);

    // Go back and cross forward again
    rerender({ progress: 0.3 });
    rerender({ progress: 0.7 });
    expect(onEnter).toHaveBeenCalledTimes(1); // Still just 1
  });

  it('does not fire when progress stays on the same side of threshold', () => {
    const onEnter = vi.fn();
    const events = [{ at: 0.5, onEnter }];

    const { rerender } = renderHook(
      ({ progress }) => useScrollEvent(progress, events),
      { initialProps: { progress: 0.1 } }
    );

    rerender({ progress: 0.2 });
    rerender({ progress: 0.3 });
    rerender({ progress: 0.4 });
    expect(onEnter).not.toHaveBeenCalled();
  });

  it('handles multiple events independently', () => {
    const onA = vi.fn();
    const onB = vi.fn();
    const events = [
      { at: 0.25, onEnter: onA },
      { at: 0.75, onEnter: onB },
    ];

    const { rerender } = renderHook(
      ({ progress }) => useScrollEvent(progress, events),
      { initialProps: { progress: 0.1 } }
    );

    rerender({ progress: 0.3 });
    expect(onA).toHaveBeenCalledTimes(1);
    expect(onB).not.toHaveBeenCalled();

    rerender({ progress: 0.8 });
    expect(onB).toHaveBeenCalledTimes(1);
  });
});
