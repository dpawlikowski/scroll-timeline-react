import React from 'react';
import { useScrollTimeline } from '../hooks/useScrollTimeline';

export interface SequenceItem {
  id: string;
  range: [number, number]; // e.g. [0, 0.5] means 0% to 50% of the parent scroll
  component: React.ReactNode;
}

export interface SequenceProps {
  items: SequenceItem[];
  style?: React.CSSProperties;
}

/**
 * Advanced Composition System
 * Orchestrates multiple animations sequentially during the scroll of the parent container.
 */
export const Sequence: React.FC<SequenceProps> = ({ items, style }) => {
  const { containerRef, progress } = useScrollTimeline({ trackProgress: true });

  return (
    <div ref={containerRef} style={{ position: 'relative', minHeight: '300vh', ...style }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {items.map((item) => {
          const [start, end] = item.range;
          // Calculate local progress for this item
          let localProgress = 0;
          if (progress > start) {
            localProgress = (progress - start) / (end - start);
          }
          if (progress >= end) {
            localProgress = 1;
          }

          // Active if localProgress is between 0 and 1, but we can also leave it up to the child
          const isActive = progress >= start && progress <= end;

          return (
            <div 
              key={item.id}
              style={{
                position: 'absolute',
                opacity: localProgress > 0 && localProgress < 1 ? 1 : (localProgress === 1 ? 0 : 0),
                transform: `translateY(${(1 - localProgress) * 50}px) scale(${0.9 + localProgress * 0.1})`,
                transition: 'opacity 0.2s, transform 0.2s',
                pointerEvents: isActive ? 'auto' : 'none',
                zIndex: isActive ? 10 : 1
              }}
            >
              {item.component}
            </div>
          );
        })}
      </div>
    </div>
  );
};
