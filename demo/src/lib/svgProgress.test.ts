import { describe, it, expect } from 'vitest';
import {
  strokeDashoffsetForProgress,
  RADIAL_GAUGE_CIRCUMFERENCE,
  RADIAL_GAUGE_RADIUS,
  CHART_PATH_LENGTH,
} from './svgProgress';

describe('RADIAL_GAUGE_CIRCUMFERENCE', () => {
  it('is 2·π·r for the gauge radius (the ~283 the demo used to hard-code)', () => {
    expect(RADIAL_GAUGE_CIRCUMFERENCE).toBeCloseTo(2 * Math.PI * RADIAL_GAUGE_RADIUS);
    expect(Math.round(RADIAL_GAUGE_CIRCUMFERENCE)).toBe(283);
  });
});

describe('strokeDashoffsetForProgress', () => {
  it('is the full path length when nothing is drawn yet (progress 0)', () => {
    expect(strokeDashoffsetForProgress(CHART_PATH_LENGTH, 0)).toBe(CHART_PATH_LENGTH);
  });

  it('is 0 when fully drawn (progress 1)', () => {
    expect(strokeDashoffsetForProgress(CHART_PATH_LENGTH, 1)).toBe(0);
  });

  it('is half the length at the midpoint', () => {
    expect(strokeDashoffsetForProgress(CHART_PATH_LENGTH, 0.5)).toBe(CHART_PATH_LENGTH / 2);
  });

  it('clamps overshoot on both ends so the stroke never inverts', () => {
    expect(strokeDashoffsetForProgress(CHART_PATH_LENGTH, 1.5)).toBe(0);
    expect(strokeDashoffsetForProgress(CHART_PATH_LENGTH, -0.5)).toBe(CHART_PATH_LENGTH);
  });
});
