import React, { useRef } from 'react';
import { useViewTimeline, useAnimationProgress } from 'scroll-timeline-react';

export const AppleZoom: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Bind the scroll progress of this section container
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
        height: '250vh', // long scroll track
        background: '#04060c',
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
        {/* Layer 1: The Zooming Core (Apple style) */}
        <div
          className="anim-apple-zoom"
          style={{
            position: 'absolute',
            width: '160px',
            height: '160px',
            borderRadius: '40px',
            background: 'linear-gradient(135deg, #6366f1 0%, #d946ef 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 50px rgba(99, 102, 241, 0.4)',
            zIndex: 5,
            willChange: 'transform, opacity, filter',
            pointerEvents: 'none',
            ...targetStyle,
          }}
        >
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: '#fff' }}
          >
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        </div>

        {/* Layer 2: Grid emerging behind the zoomed lens */}
        <div
          className="anim-grid-fade"
          style={{
            position: 'absolute',
            width: '100%',
            maxWidth: '1200px',
            padding: '24px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
            zIndex: 2,
            willChange: 'transform, opacity',
            ...targetStyle,
          }}
        >
          <div className="glass-panel" style={{ padding: '32px', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#6366f1' }}>FUNKCJA 01</span>
            <h4 style={{ fontSize: '20px', fontWeight: 700, margin: '12px 0' }}>Błyskawiczne API</h4>
            <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, lineHeight: 1.6 }}>
              Direct integration z natywnym wątkiem graficznym bez odwołań do main-thread.
            </p>
          </div>
          <div className="glass-panel" style={{ padding: '32px', border: '1px solid rgba(217, 70, 239, 0.2)' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#d946ef' }}>FUNKCJA 02</span>
            <h4 style={{ fontSize: '20px', fontWeight: 700, margin: '12px 0' }}>Brak Wycieków</h4>
            <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, lineHeight: 1.6 }}>
              Automatyczne sprzątanie instancji ResizeObserver i IntersectionObserver przy unmount.
            </p>
          </div>
          <div className="glass-panel" style={{ padding: '32px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#3b82f6' }}>FUNKCJA 03</span>
            <h4 style={{ fontSize: '20px', fontWeight: 700, margin: '12px 0' }}>Zero Jank</h4>
            <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, lineHeight: 1.6 }}>
              Obrazy i animacje nie przycinają się nawet podczas ciężkich operacji obliczeniowych.
            </p>
          </div>
        </div>

        {/* Section title description overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            left: '5%',
            zIndex: 10,
            display: 'flex',
            alignItems: 'baseline',
            gap: '16px',
          }}
        >
          <span style={{ fontSize: '40px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
            Efekt <span style={{ color: '#d946ef' }}>Przejścia Apple Zoom</span>
          </span>
          <span style={{ color: '#64748b', fontSize: '14px', fontWeight: 600 }}>
            SKALA OBIEKTU: x{Math.max(1, Math.round(percentage * 0.35))}
          </span>
        </div>
      </div>
    </div>
  );
};
export default AppleZoom;
