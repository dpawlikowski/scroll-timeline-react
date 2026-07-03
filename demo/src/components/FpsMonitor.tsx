import React, { useState, useEffect, useRef } from 'react';

export const FpsMonitor: React.FC = () => {
  const [fps, setFps] = useState(0);
  const frameRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(performance.now());
  const framesCountRef = useRef<number>(0);

  useEffect(() => {
    const loop = (time: number) => {
      framesCountRef.current++;
      const delta = time - lastTimeRef.current;
      
      // Update FPS every 500ms
      if (delta >= 500) {
        setFps(Math.round((framesCountRef.current * 1000) / delta));
        framesCountRef.current = 0;
        lastTimeRef.current = time;
      }
      
      frameRef.current = requestAnimationFrame(loop);
    };

    frameRef.current = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <div
      className="glass-panel"
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1000,
        padding: '12px 24px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 700, letterSpacing: '0.1em' }}>
          MAIN THREAD
        </span>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
          <span
            style={{
              fontSize: '24px',
              fontWeight: 800,
              color: fps >= 55 ? '#10b981' : fps >= 30 ? '#f59e0b' : '#ef4444',
            }}
          >
            {fps}
          </span>
          <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>FPS</span>
        </div>
      </div>
      
      {/* Blinking indicator for live monitoring */}
      <div
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: fps >= 55 ? '#10b981' : fps >= 30 ? '#f59e0b' : '#ef4444',
          boxShadow: `0 0 10px ${fps >= 55 ? '#10b981' : fps >= 30 ? '#f59e0b' : '#ef4444'}`,
          animation: 'pulse 1s infinite alternate',
        }}
      />
      <style>{`
        @keyframes pulse {
          from { opacity: 0.5; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};
export default FpsMonitor;
