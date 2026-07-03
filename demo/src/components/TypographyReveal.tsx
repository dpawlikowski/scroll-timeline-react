import React, { useRef } from 'react';
import { useViewTimeline, useAnimationProgress } from 'scroll-timeline-react';

export const TypographyReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: viewRef, style: viewStyle } = useViewTimeline({
    axis: 'block',
    inset: '20% 20%', // reveal starts later and ends earlier for better readability
  });

  const progress = useAnimationProgress(containerRef);
  const percentage = Math.round(progress * 100);

  const text = "NATYWNE SCROLL-DRIVEN ANIMATIONS PRZENOSZĄ OBLICZENIA Z WĄTKU GŁÓWNEGO JS BEZPOŚREDNIO NA KARTĘ GRAFICZNĄ. TWOJA STRONA DZIAŁA W 120 FPS NAWET PODCZAS RENDEROWANIA DUŻYCH EFEKTÓW WIZUALNYCH.";
  const words = text.split(' ');

  // Gap between word triggers: we want all words to finish reveal by 90% progress
  const gap = 0.8 / words.length;

  return (
    <>
      <style>{`
        @keyframes dummy-reveal-anim {
          from { opacity: 1; }
          to { opacity: 1; }
        }
      `}</style>
      <section
      ref={(node) => {
        (containerRef as any).current = node;
        viewRef(node);
      }}
      style={{
        width: '100%',
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '120px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        position: 'relative',
        ...viewStyle,
        animationName: 'dummy-reveal-anim',
      }}
    >
      {/* Glow highlight behind text */}
      <div
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          fontSize: '12px',
          fontWeight: 800,
          letterSpacing: '0.3em',
          color: '#ec4899',
          marginBottom: '24px',
          zIndex: 1,
        }}
      >
        DOKŁADNY REVEAL TYPOGRAFICZNY
      </div>

      {/* Main text box */}
      <h2
        style={{
          fontSize: 'clamp(20px, 3.5vw, 36px)',
          fontWeight: 800,
          lineHeight: 1.5,
          textAlign: 'center',
          color: '#1e293b', // base dark gray
          margin: 0,
          letterSpacing: '-0.01em',
          zIndex: 1,
        }}
      >
        {words.map((word, idx) => {
          // The math formula for opacity:
          // We start checking at idx * gap. Speed factor is 12 (quick reveal per word).
          const wordOffset = idx * gap;
          return (
            <span
              key={idx}
              style={{
                display: 'inline-block',
                marginRight: '12px',
                // Calculate color transition from dark slate to bright white using JS progress
                color: `rgba(248, 250, 252, ${Math.max(0.12, Math.min(1, (progress - wordOffset) * 12))})`,
                // Glow effect that intensifies when revealed
                textShadow: `0 0 25px rgba(168, 85, 247, ${Math.max(0, Math.min(0.8, (progress - wordOffset) * 12))})`,
                transition: 'color 0.1s linear, text-shadow 0.1s linear',
              }}
            >
              {word}
            </span>
          );
        })}
      </h2>

      {/* Dashboard Progress indicator */}
      <div
        style={{
          marginTop: '40px',
          fontSize: '13px',
          color: '#64748b',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          fontWeight: 600,
          zIndex: 1,
        }}
      >
        <span>STAN WIDOCZNOŚCI TEKSTU:</span>
        <div
          style={{
            width: '120px',
            height: '4px',
            backgroundColor: '#1e293b',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${percentage}%`,
              backgroundColor: '#ec4899',
              transition: 'width 0.05s ease-out',
            }}
          />
        </div>
        <span style={{ color: '#ec4899' }}>{percentage}%</span>
      </div>
    </section>
    </>
  );
};
export default TypographyReveal;
