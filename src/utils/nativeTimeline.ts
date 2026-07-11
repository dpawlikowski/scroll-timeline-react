/**
 * Typed accessors for the native `ScrollTimeline` / `ViewTimeline` constructors.
 *
 * These are part of the CSS Scroll-driven Animations API and are not yet in
 * TypeScript's `lib.dom`, so they must be read off `window` behind a narrow,
 * one-place cast rather than leaking `any` into the hooks' public return types.
 * Both produce a standard {@link AnimationTimeline}, which consumers can use
 * with full typing (`timeline.currentTime`, etc.).
 */

export interface ScrollTimelineInit {
  source?: Element | null;
  axis?: string;
}

export interface ViewTimelineInit {
  subject?: Element;
  axis?: string;
  inset?: string;
}

export type ScrollTimelineConstructor = new (init: ScrollTimelineInit) => AnimationTimeline;
export type ViewTimelineConstructor = new (init: ViewTimelineInit) => AnimationTimeline;

interface NativeTimelineGlobals {
  ScrollTimeline?: ScrollTimelineConstructor;
  ViewTimeline?: ViewTimelineConstructor;
}

const nativeGlobals = (): NativeTimelineGlobals =>
  typeof window === 'undefined' ? {} : (window as unknown as NativeTimelineGlobals);

export const getScrollTimelineConstructor = (): ScrollTimelineConstructor | undefined =>
  nativeGlobals().ScrollTimeline;

export const getViewTimelineConstructor = (): ViewTimelineConstructor | undefined =>
  nativeGlobals().ViewTimeline;
