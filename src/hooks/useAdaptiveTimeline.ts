import { useEffect, useState } from 'react';
import { db } from '../utils/db';

export interface AdaptiveConfig {
  /** The unique key for this animation/sequence */
  key: string;
  /** Max plays before adaptive behavior kicks in. Default: 3 */
  threshold?: number;
}

export function useAdaptiveTimeline(config: AdaptiveConfig) {
  const [playCount, setPlayCount] = useState<number>(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    const { key } = config;

    // Fetch the current play count from IndexedDB
    db.getPlayCount(key).then(count => {
      if (mounted) {
        setPlayCount(count);
        setIsReady(true);
      }
    });

    // We increment it automatically. The next time the page loads, 
    // it will read the incremented count.
    db.incrementPlayCount(key);

    return () => {
      mounted = false;
    };
  }, [config.key]);

  const threshold = config.threshold || 3;
  const isVeteran = playCount >= threshold;

  // For veterans, we can provide a speed multiplier, or skip animations entirely.
  // speedMultiplier will be 1.0 initially, then 2.0 or 3.0 for veterans.
  const speedMultiplier = isVeteran ? 2.0 : 1.0;
  const skip = playCount >= (threshold * 2);

  return { playCount, isVeteran, speedMultiplier, skip, isReady };
}
