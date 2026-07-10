import { describe, it, expect } from 'vitest';
import {
  computeFps,
  fpsColor,
  FPS_COLOR,
  SMOOTH_FPS_THRESHOLD,
  ACCEPTABLE_FPS_THRESHOLD,
} from './performance';

describe('computeFps', () => {
  it('converts a frame count over an interval into rounded FPS', () => {
    // 30 frames in 500ms -> 60fps
    expect(computeFps(30, 500)).toBe(60);
  });

  it('rounds to the nearest whole frame rate', () => {
    // 59 frames in 1000ms -> 59fps
    expect(computeFps(59, 1000)).toBe(59);
    // 1 frame in 30ms -> 33.33 -> 33
    expect(computeFps(1, 30)).toBe(33);
  });

  it('returns 0 for a zero or negative interval instead of NaN/Infinity', () => {
    expect(computeFps(10, 0)).toBe(0);
    expect(computeFps(10, -5)).toBe(0);
  });
});

describe('fpsColor', () => {
  it('is the smooth colour at and above the smooth threshold', () => {
    expect(fpsColor(60)).toBe(FPS_COLOR.smooth);
    expect(fpsColor(SMOOTH_FPS_THRESHOLD)).toBe(FPS_COLOR.smooth);
  });

  it('is the acceptable colour between the two thresholds', () => {
    expect(fpsColor(SMOOTH_FPS_THRESHOLD - 1)).toBe(FPS_COLOR.acceptable);
    expect(fpsColor(ACCEPTABLE_FPS_THRESHOLD)).toBe(FPS_COLOR.acceptable);
  });

  it('is the poor colour below the acceptable threshold', () => {
    expect(fpsColor(ACCEPTABLE_FPS_THRESHOLD - 1)).toBe(FPS_COLOR.poor);
    expect(fpsColor(0)).toBe(FPS_COLOR.poor);
  });
});
