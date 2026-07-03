import React, { useRef } from 'react';
import { useViewTimeline, useAnimationProgress } from 'scroll-timeline-react';

export const HorizontalScroll: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Bind the scroll progress of this section container using named timelines
  const { ref: viewRef, subjectStyle, targetStyle } = useViewTimeline({
    axis: 'block',
    inset: '0% 0%',
  });

  const progress = useAnimationProgress(containerRef);
  const percentage = Math.round(progress * 100);

  const panels = [
    {
      title: 'Zaprojektowany dla UX',
      tag: '01 / SYSTEM',
      desc: 'Wizualne efekty przyciągają uwagę użytkownika i zwiększają zaangażowanie bez spowalniania animacji.',
      gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    },
    {
      title: 'Compositor Thread',
      tag: '02 / ARCHITEKTURA',
      desc: 'Dzięki natywnemu API, klatki są renderowane bezpośrednio na karcie graficznej. Płynność nawet przy 120Hz.',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
    },
    {
      title: 'Zoptymalizowany pod Mobile',
      tag: '03 / RESPONSYWNOŚĆ',
      desc: 'Automatyczne dopasowanie do dotykowego skrolowania w telefonach. Zero jiggling i przeskakiwania obrazu.',
      gradient: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
    },
  ];

  return (
    <div
      ref={(node) => {
        (containerRef as any).current = node;
        viewRef(node);
      }}
      style={{
        position: 'relative',
        height: '300vh', // 300vh gives space to scroll
        width: '100%',
        background: '#04060b',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        ...subjectStyle,
      }}
    >
      {/* Sticky container that locks the viewport while horizontal scroll occurs */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {/* Title overlay */}
        <div
          style={{
            position: 'absolute',
            top: '80px',
            left: '5%',
            zIndex: 10,
            display: 'flex',
            alignItems: 'baseline',
            gap: '24px',
          }}
        >
          <h2 style={{ fontSize: '36px', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
            Przewijanie <span className="gradient-text">Horyzontalne</span>
          </h2>
          <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 600 }}>
            POSTĘP SEKCJI: {percentage}%
          </span>
        </div>

        {/* Horizontal Track Wrapper */}
        <div
          className="anim-horizontal-scroll"
          style={{
            display: 'flex',
            width: '300vw', // 3 sections wide
            height: '60vh',
            transform: `translateX(calc(var(--view-progress, 0) * -66.6%))`, // Slide track based on scroll progress in fallback
            willChange: 'transform',
            ...targetStyle,
          }}
        >
          {panels.map((panel, idx) => (
            <div
              key={idx}
              style={{
                width: '100vw',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                padding: '0 5%',
              }}
            >
              {/* Panel card container */}
              <div
                className="glass-panel"
                style={{
                  width: '90%',
                  maxWidth: '1000px',
                  height: '100%',
                  borderRadius: '24px',
                  padding: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '40px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Panel gradient glow */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-10%',
                    left: '-10%',
                    width: '300px',
                    height: '300px',
                    background: panel.gradient,
                    filter: 'blur(100px)',
                    opacity: 0.15,
                    borderRadius: '50%',
                    pointerEvents: 'none',
                  }}
                />

                {/* Left content */}
                <div style={{ flex: 1, zIndex: 1 }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      letterSpacing: '0.2em',
                      color: '#a855f7',
                      display: 'block',
                      marginBottom: '16px',
                    }}
                  >
                    {panel.tag}
                  </span>
                  <h3
                    style={{
                      fontSize: 'clamp(24px, 4vw, 44px)',
                      fontWeight: 800,
                      margin: '0 0 20px 0',
                      letterSpacing: '-0.02em',
                      lineHeight: 1.1,
                      color: '#f8fafc',
                    }}
                  >
                    {panel.title}
                  </h3>
                  <p style={{ fontSize: '16px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                    {panel.desc}
                  </p>
                </div>

                {/* Right decorative visual block */}
                <div
                  style={{
                    width: '300px',
                    height: '300px',
                    borderRadius: '20px',
                    background: panel.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      width: '80%',
                      height: '80%',
                      borderRadius: '50%',
                      border: '2px dashed rgba(255, 255, 255, 0.2)',
                      animation: 'spin 20s linear infinite',
                    }}
                  />
                  <span style={{ fontSize: '80px', fontWeight: 800, color: 'rgba(255,255,255,0.15)' }}>
                    0{idx + 1}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Dynamic spinning animation helper */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
export default HorizontalScroll;
