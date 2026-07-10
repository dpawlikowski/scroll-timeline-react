/**
 * Geometry helpers for the demo's scroll-driven SVG "drawing" effects.
 *
 * Both the radial gauge and the line chart animate by sweeping a
 * `stroke-dashoffset` from "fully hidden" (offset === path length) to
 * "fully drawn" (offset === 0). Deriving the offset from a single named
 * length keeps `strokeDasharray` and `strokeDashoffset` guaranteed in sync.
 */

/** Radius of the radial gauge circle in the SVG's user units. */
export const RADIAL_GAUGE_RADIUS = 45;

/**
 * Circumference of the radial gauge (2·π·r). This is the dash length that a
 * full sweep must cover — the hand-tuned `283` this replaces was just an
 * eyeballed rounding of the same value.
 */
export const RADIAL_GAUGE_CIRCUMFERENCE = 2 * Math.PI * RADIAL_GAUGE_RADIUS;

/**
 * Total drawn length of the line-chart `<path>`, in the SVG's user units.
 * Must match the path's rendered length so the draw-on completes exactly at
 * `progress === 1`.
 */
export const CHART_PATH_LENGTH = 600;

/**
 * The `stroke-dashoffset` for a stroke of `pathLength` at a given draw
 * `progress` (0 = hidden, 1 = fully drawn). Progress is clamped so scroll
 * values that overshoot [0, 1] can't push the stroke past either end.
 */
export const strokeDashoffsetForProgress = (pathLength: number, progress: number): number => {
  const clamped = Math.min(1, Math.max(0, progress));
  return pathLength * (1 - clamped);
};
