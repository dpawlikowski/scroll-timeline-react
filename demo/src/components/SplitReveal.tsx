import React, { useRef } from 'react';
import { useViewTimeline, useAnimationProgress } from 'scroll-timeline-react';

export const SplitReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: viewRef, subjectStyle, targetStyle } = useViewTimeline({
    axis: 'block',
    inset: '0% 0%',
  });

  const progress = useAnimationProgress(containerRef);
  const percentage = Math.round(progress * 100);

  return (
    <div
      ref={(node) => {
        (containerRef as any).current = node;
        viewRef(node);
      }}
      style={{
        position: 'relative',
        height: '200vh',
        background: '#040714',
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
        }}
      >
        {/* Background Revealed Content: The Central Showcase */}
        <div
          className="anim-content-grow glass-panel"
          style={{
            position: 'absolute',
            width: '90%',
            maxWidth: '900px',
            padding: '60px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '24px',
            border: '1px solid rgba(168, 85, 247, 0.25)',
            boxShadow: '0 0 50px rgba(168, 85, 247, 0.2)',
            zIndex: 1,
            willChange: 'transform, opacity',
            ...targetStyle,
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'rgba(168, 85, 247, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              color: '#a855f7',
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          <h3 style={{ fontSize: '32px', fontWeight: 800, margin: 0, color: '#f8fafc' }}>
            Bezpieczeństwo i Niezawodność
          </h3>
          <p style={{ fontSize: '16px', color: '#94a3b8', lineHeight: 1.7, margin: 0, maxWidth: '600px' }}>
            Nasza biblioteka nie modyfikuje domyślnych zachowań przewijania przeglądarki (no scrolljacking).
            Użytkownik zachowuje pełną kontrolę nad pętlą scrolla, co gwarantuje optymalną dostępność (accessibility) oraz naturalny UX.
          </p>

          <div
            style={{
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.15em',
              color: '#64748b',
              marginTop: '12px',
            }}
          >
            ODBLOKOWANO PRZEZ SCROLL: {percentage}%
          </div>
        </div>

        {/* Foreground Layer: Left Curtain Panel (Moves Up) */}
        <div
          className="anim-curtain-up"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '50.1%', // 50.1% prevents subpixel gap in center
            height: '100%',
            background: 'linear-gradient(135deg, #0f172a 0%, #020617 100%)',
            borderRight: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingRight: '60px',
            zIndex: 3,
            willChange: 'transform',
            ...targetStyle,
          }}
        >
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#a855f7', letterSpacing: '0.2em' }}>
              PANEL LEWY
            </span>
            <h4 style={{ fontSize: '28px', fontWeight: 800, margin: '8px 0 0 0' }}>Rozsuwanie...</h4>
          </div>
        </div>

        {/* Foreground Layer: Right Curtain Panel (Moves Down) */}
        <div
          className="anim-curtain-down"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '50%',
            height: '100%',
            background: 'linear-gradient(135deg, #020617 0%, #0f172a 100%)',
            borderLeft: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingLeft: '60px',
            zIndex: 3,
            willChange: 'transform',
            ...targetStyle,
          }}
        >
          <div>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#ec4899', letterSpacing: '0.2em' }}>
              PANEL PRAWY
            </span>
            <h4 style={{ fontSize: '28px', fontWeight: 800, margin: '8px 0 0 0' }}>...Kurtyny 3D</h4>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SplitReveal;
