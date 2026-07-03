import React from 'react';
import { useScrollTimeline } from 'scroll-timeline-react';

export const ProgressBar: React.FC = () => {
  const { targetRef, targetStyle, progress } = useScrollTimeline({
    source: 'root',
    axis: 'block',
    trackProgress: true, // We track progress to display the percentage badge
  });

  const percentage = Math.round(progress * 100);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '4px', zIndex: 100 }}>
      {/* Scroll indicator bar */}
      <div
        ref={targetRef}
        className="anim-progress-bar"
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)',
          transformOrigin: '0% 50%',
          ...targetStyle,
        }}
      />

      {/* Reactive JS Progress Indicator Badge */}
      <div
        className="glass-panel"
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          padding: '6px 14px',
          fontSize: '14px',
          fontWeight: 600,
          color: '#e2e8f0',
          borderRadius: '20px',
          border: '1px solid rgba(99, 102, 241, 0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        }}
      >
        <span style={{ display: 'inline-block', width: '8px', height: '8px', backgroundColor: '#ec4899', borderRadius: '50%' }} />
        <span>Postęp: {percentage}%</span>
      </div>
    </div>
  );
};
export default ProgressBar;
