/**
 * Frame-rate helpers shared by the demo's live performance widgets.
 *
 * Keeping the maths and the colour thresholds here (rather than inline in the
 * components) means the "what counts as smooth?" rules live in exactly one
 * place, are unit-testable without a DOM, and never drift apart between the
 * numeric readout and the status indicator.
 */

/** Milliseconds in one second — used to convert a frame count into frames-per-second. */
export const MS_PER_SECOND = 1000;

/**
 * How often the FPS readout recomputes. Long enough to average out jitter,
 * short enough to still feel "live".
 */
export const FPS_UPDATE_INTERVAL_MS = 500;

/** At or above this FPS the animation is considered visually smooth (60fps target). */
export const SMOOTH_FPS_THRESHOLD = 55;

/** Below {@link SMOOTH_FPS_THRESHOLD} but at or above this is "acceptable but janky". */
export const ACCEPTABLE_FPS_THRESHOLD = 30;

/** Status colours keyed by performance band (Tailwind emerald / amber / red). */
export const FPS_COLOR = {
  smooth: '#10b981',
  acceptable: '#f59e0b',
  poor: '#ef4444',
} as const;

/**
 * Frames-per-second observed over `elapsedMs`, rounded to a whole number.
 * Returns 0 for a non-positive interval instead of producing NaN/Infinity.
 */
export const computeFps = (frameCount: number, elapsedMs: number): number =>
  elapsedMs > 0 ? Math.round((frameCount * MS_PER_SECOND) / elapsedMs) : 0;

/** The status colour for a given frame rate, following the two thresholds above. */
export const fpsColor = (fps: number): string => {
  if (fps >= SMOOTH_FPS_THRESHOLD) return FPS_COLOR.smooth;
  if (fps >= ACCEPTABLE_FPS_THRESHOLD) return FPS_COLOR.acceptable;
  return FPS_COLOR.poor;
};
