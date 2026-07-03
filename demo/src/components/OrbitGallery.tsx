import React, { useRef } from 'react';
import { useViewTimeline, useAnimationProgress } from 'scroll-timeline-react';

export const OrbitGallery: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(node => {});

  // Bind the scroll progress of this section container using named timelines
  const { ref: viewRef, subjectStyle, targetStyle } = useViewTimeline({
    axis: 'block',
    inset: '0% 0%',
  });

  const progress = useAnimationProgress(containerRef as any);
  const rotationAngle = Math.round(progress * 360);

  return (
    <div
      ref={(node) => {
        (containerRef as any).current = node;
        viewRef(node);
      }}
      style={{
        position: 'relative',
        height: '200vh',
        background: '#02040a',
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
        {/* Central Glowing Core Element */}
        <div
          style={{
            position: 'absolute',
            width: '140px',
            height: '140px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)',
            filter: 'blur(10px)',
            opacity: 0.8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: 800,
            letterSpacing: '0.15em',
            color: '#fff',
            border: '2px solid rgba(168, 85, 247, 0.5)',
            boxShadow: '0 0 40px rgba(168, 85, 247, 0.5)',
            zIndex: 1,
          }}
        >
          CORE
        </div>

        {/* Orbit Path Circles (visual helper lines) */}
        <div
          style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            border: '1px dashed rgba(255, 255, 255, 0.08)',
            transform: 'rotateX(60deg) rotateY(15deg)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            border: '1px dashed rgba(255, 255, 255, 0.05)',
            transform: 'rotateX(45deg) rotateY(-30deg)',
            pointerEvents: 'none',
          }}
        />

        {/* Planet 1: Indigo */}
        <div
          className="anim-orbit-1 glass-panel"
          style={{
            position: 'absolute',
            width: '100px',
            height: '100px',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3,
            willChange: 'transform, opacity',
            ...targetStyle,
          }}
        >
          <span style={{ fontSize: '10px', fontWeight: 800, color: '#6366f1' }}>INDIGO</span>
          <span style={{ fontSize: '14px', fontWeight: 600 }}>FAST</span>
        </div>

        {/* Planet 2: Pink */}
        <div
          className="anim-orbit-2 glass-panel"
          style={{
            position: 'absolute',
            width: '110px',
            height: '110px',
            border: '1px solid rgba(236, 72, 153, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3,
            willChange: 'transform, opacity',
            ...targetStyle,
          }}
        >
          <span style={{ fontSize: '10px', fontWeight: 800, color: '#ec4899' }}>PINK</span>
          <span style={{ fontSize: '14px', fontWeight: 600 }}>LIGHT</span>
        </div>

        {/* Planet 3: Cyan */}
        <div
          className="anim-orbit-3 glass-panel"
          style={{
            position: 'absolute',
            width: '90px',
            height: '90px',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3,
            willChange: 'transform, opacity',
            ...targetStyle,
          }}
        >
          <span style={{ fontSize: '10px', fontWeight: 800, color: '#06b6d4' }}>CYAN</span>
          <span style={{ fontSize: '14px', fontWeight: 600 }}>SMOOTH</span>
        </div>

        {/* Info overlay */}
        <div
          style={{
            position: 'absolute',
            top: '80px',
            left: '5%',
            zIndex: 10,
            display: 'flex',
            alignItems: 'baseline',
            gap: '16px',
          }}
        >
          <span style={{ fontSize: '36px', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
            Wielokierunkowa <span className="gradient-text">Paralaksa Orbitalna 3D</span>
          </span>
          <span style={{ color: '#64748b', fontSize: '14px', fontWeight: 600 }}>
            KĄT ROTACJI: {rotationAngle}°
          </span>
        </div>
      </div>
    </div>
  );
};
export default OrbitGallery;
