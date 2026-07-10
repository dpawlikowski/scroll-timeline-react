import React, { useRef } from 'react';
import { useViewTimeline, useAnimationProgress } from 'scroll-timeline-react';
import {
  RADIAL_GAUGE_RADIUS,
  RADIAL_GAUGE_CIRCUMFERENCE,
  CHART_PATH_LENGTH,
  strokeDashoffsetForProgress,
} from '../lib/svgProgress';

export const DashboardStats: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: viewRef, subjectStyle, targetStyle } = useViewTimeline({
    axis: 'block',
    inset: '0% 0%',
  });

  const progress = useAnimationProgress(containerRef);
  const percentage = Math.round(progress * 100);

  // Radial gauge and line chart both draw on by sweeping their dash offset
  // from the full path length (empty) down to 0 (full) as the user scrolls.
  const radialDashoffset = strokeDashoffsetForProgress(RADIAL_GAUGE_CIRCUMFERENCE, progress);
  const chartDashoffset = strokeDashoffsetForProgress(CHART_PATH_LENGTH, progress);

  return (
    <div
      ref={(node) => {
        (containerRef as any).current = node;
        viewRef(node);
      }}
      style={{
        position: 'relative',
        height: '180vh',
        background: '#020308',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        ...subjectStyle,
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
        }}
      >
        <div
          className="glass-panel"
          style={{
            width: '100%',
            maxWidth: '1000px',
            padding: '48px',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          {/* Left panel: Radial Progress Dashboard */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div style={{ position: 'relative', width: '200px', height: '200px' }}>
              <svg width="200" height="200" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r={RADIAL_GAUGE_RADIUS}
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="8"
                />
                {/* Foreground animated path */}
                <circle
                  cx="50"
                  cy="50"
                  r={RADIAL_GAUGE_RADIUS}
                  fill="none"
                  stroke="url(#purpleGradient)"
                  strokeWidth="8"
                  strokeDasharray={RADIAL_GAUGE_CIRCUMFERENCE}
                  strokeDashoffset={radialDashoffset}
                  strokeLinecap="round"
                  style={{
                    transition: 'stroke-dashoffset 0.05s ease-out',
                  }}
                />
                <defs>
                  <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Centered Value */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                }}
              >
                <span style={{ fontSize: '36px', fontWeight: 800, color: '#f8fafc' }}>{percentage}%</span>
                <span style={{ fontSize: '10px', fontWeight: 700, color: '#64748b', letterSpacing: '0.1em' }}>
                  PERFORMANCE
                </span>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <h4 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 600 }}>Napełnianie Wskaźników</h4>
              <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: 1.5 }}>
                Kołowy wykres dasharray płynnie reaguje na każdą klatkę scrolla.
              </p>
            </div>
          </div>

          {/* Right panel: Line Chart Drawing */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#8b5cf6', letterSpacing: '0.2em' }}>
                MONITORING WĄTKU GPU
              </span>
              <h3 style={{ fontSize: '28px', fontWeight: 800, margin: '8px 0 0 0', letterSpacing: '-0.02em' }}>
                Wizualizacja Płynności Wykresów
              </h3>
            </div>

            {/* SVG Line Graph (length is ~600px) */}
            <div
              style={{
                width: '100%',
                height: '140px',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                padding: '16px',
                position: 'relative',
              }}
            >
              <svg width="100%" height="100%" viewBox="0 0 300 100" preserveAspectRatio="none">
                {/* Background grid lines */}
                <line x1="0" y1="25" x2="300" y2="25" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                <line x1="0" y1="75" x2="300" y2="75" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

                {/* Animated Chart Line */}
                <path
                  className="anim-draw-chart"
                  d="M0 80 Q 50 20, 100 60 T 200 40 T 300 10"
                  fill="none"
                  stroke="#ec4899"
                  strokeWidth="3"
                  strokeDasharray={CHART_PATH_LENGTH}
                  strokeDashoffset={chartDashoffset}
                  style={{
                    willChange: 'stroke-dashoffset',
                    ...targetStyle,
                  }}
                />
              </svg>
            </div>

            <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 }}>
              Wykresy wektorowe SVG są idealnym sposobem na prezentowanie historii skrolowania w interaktywnych landing page. 
              Zapewnia to dynamiczne opowiadanie historii oparte o czyste współrzędne matematyczne.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DashboardStats;
