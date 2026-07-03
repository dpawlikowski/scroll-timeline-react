import React from 'react';
import { Parallax } from 'scroll-timeline-react';

export const ParallaxHero: React.FC = () => {
  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        background: 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)',
      }}
    >
      {/* Background Neon Grid Layer (Slower movement) */}
      <Parallax
        speed={0.2}
        className="anim-parallax-bg"
        style={{
          position: 'absolute',
          top: '-10%',
          left: 0,
          width: '100%',
          height: '120%',
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          backgroundPosition: 'center center',
          pointerEvents: 'none',
        }}
      />

      {/* Floating Particles Layer */}
      <Parallax
        speed={0.5}
        className="anim-parallax-stars"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '150%',
          backgroundImage: 'radial-gradient(rgba(236, 72, 153, 0.1) 1.5px, transparent 1.5px), radial-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px, 40px 40px',
          backgroundPosition: '0 0, 20px 20px',
          pointerEvents: 'none',
        }}
      />

      {/* Centered Heading Content Layer (Faster movement) */}
      <Parallax
        speed={1.5}
        className="anim-parallax-content"
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 24px',
          maxWidth: '800px',
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontSize: '14px',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            color: '#a855f7',
            marginBottom: '16px',
            fontWeight: 800,
          }}
        >
          Baseline 2026 Ready
        </div>
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 800,
            margin: 0,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
          }}
        >
          Animacje Skrolowania <br />
          <span className="gradient-text">Bez Spadków FPS</span>
        </h1>
        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: '#94a3b8',
            maxWidth: '600px',
            margin: '24px 0 32px 0',
            lineHeight: 1.6,
          }}
        >
          Biblioteka <strong>scroll-timeline-react</strong> pozwala tworzyć parallax i efekty ujawniania na wątku kompozytora. Zero nasłuchiwania w JS, 100% płynności.
        </p>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a
            href="#reveal-section"
            className="glow-btn"
            style={{
              padding: '12px 28px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '15px',
            }}
          >
            Zobacz karty reveal ↓
          </a>
        </div>
      </Parallax>

      {/* Subtle bottom fade */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '100px',
          background: 'linear-gradient(transparent, #080b11)',
          pointerEvents: 'none',
        }}
      />
    </section>
  );
};
export default ParallaxHero;
