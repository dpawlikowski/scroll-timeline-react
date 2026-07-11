import { useEffect, useRef, useState } from 'react';
import { db } from '../utils/db';

/** Plays before adaptive (faster) behaviour kicks in, when no threshold is given. */
const DEFAULT_THRESHOLD = 3;
/** Playback speed multiplier applied once a viewer becomes a "veteran". */
const VETERAN_SPEED_MULTIPLIER = 2.0;
/** Multiplier of the threshold beyond which the animation is skipped entirely. */
const SKIP_THRESHOLD_MULTIPLIER = 2;

export interface AdaptiveConfig {
  /** The unique key for this animation/sequence */
  key: string;
  /** Max plays before adaptive behavior kicks in. Default: 3 */
  threshold?: number;
}

export function useAdaptiveTimeline(config: AdaptiveConfig) {
  const [playCount, setPlayCount] = useState<number>(0);
  const [isReady, setIsReady] = useState(false);

  // The key we've already counted a play for. Prevents React 18 StrictMode's
  // mount→cleanup→mount cycle from persisting two plays per real mount, while
  // still counting a genuine key change.
  const countedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const { key } = config;

    // Read the pre-play count first, then increment exactly once per key — this
    // ordering also avoids a race where the read could observe its own increment.
    db.getPlayCount(key).then(count => {
      if (mounted) {
        setPlayCount(count);
        setIsReady(true);
      }
      if (countedKeyRef.current !== key) {
        countedKeyRef.current = key;
        db.incrementPlayCount(key);
      }
    });

    return () => {
      mounted = false;
    };
  }, [config.key]);

  const threshold = config.threshold || DEFAULT_THRESHOLD;
  const isVeteran = playCount >= threshold;

  // For veterans, we can provide a speed multiplier, or skip animations entirely.
  const speedMultiplier = isVeteran ? VETERAN_SPEED_MULTIPLIER : 1.0;
  const skip = playCount >= threshold * SKIP_THRESHOLD_MULTIPLIER;

  return { playCount, isVeteran, speedMultiplier, skip, isReady };
}
