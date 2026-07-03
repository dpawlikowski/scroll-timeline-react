import React, { useState, useRef, useEffect } from 'react';
import { useViewTimeline, useAnimationProgress } from 'scroll-timeline-react';

export const DragControl: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sliderTrackRef = useRef<HTMLDivElement>(null);

  // 1. Scroll-driven timeline tracking for this section
  const { ref: viewRef, style: viewStyle } = useViewTimeline({
    axis: 'block',
    inset: '10% 10%',
  });

  const scrollProgress = useAnimationProgress(sectionRef);

  // 2. Drag gesture state management
  const [isDragging, setIsDragging] = useState(false);
  const [dragProgress, setDragProgress] = useState(0);

  // Determine active control value: if dragging, use drag value. Otherwise, use scroll value.
  const activeProgress = isDragging ? dragProgress : scrollProgress;
  const percentage = Math.round(activeProgress * 100);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleDrag(e.clientX);
  };

  const handleDrag = (clientX: number) => {
    if (!sliderTrackRef.current) return;
    const rect = sliderTrackRef.current.getBoundingClientRect();
    const width = rect.width;
    const offsetX = clientX - rect.left;
    const progress = Math.max(0, Math.min(1, offsetX / width));
    setDragProgress(progress);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      handleDrag(e.clientX);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  // Sync dragProgress with scrollProgress when starting a drag to prevent jumps
  useEffect(() => {
    if (!isDragging) {
      setDragProgress(scrollProgress);
    }
  }, [isDragging, scrollProgress]);

  return (
    <>
      <style>{`
        @keyframes dummy-drag-anim {
          from { opacity: 1; }
          to { opacity: 1; }
        }
      `}</style>
      <section
        ref={(node) => {
          (sectionRef as any).current = node;
          viewRef(node);
        }}
        style={{
          ...viewStyle,
          animationName: 'dummy-drag-anim',
          width: '100%',
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '100px 24px',
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '48px',
        alignItems: 'center',
        background: '#040712',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'relative',
      }}
    >
      {/* Column 1: Interactive Holographic HUD */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '400px',
          position: 'relative',
          borderRadius: '24px',
          border: '1px dashed rgba(168, 85, 247, 0.2)',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.03) 0%, transparent 80%)',
          overflow: 'hidden',
        }}
      >
        {/* Hologram Circle 1 */}
        <div
          style={{
            position: 'absolute',
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            border: '2px solid #a855f7',
            borderColor: '#a855f7 #a855f7 transparent transparent',
            transform: `rotate(${activeProgress * 360}deg)`,
            transition: isDragging ? 'none' : 'transform 0.1s ease-out',
            boxShadow: '0 0 20px rgba(168, 85, 247, 0.2)',
          }}
        />

        {/* Hologram Circle 2 (Counter rotating) */}
        <div
          style={{
            position: 'absolute',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            border: '1px dashed #ec4899',
            transform: `rotate(${-activeProgress * 720}deg) scale(${0.8 + activeProgress * 0.4})`,
            transition: isDragging ? 'none' : 'transform 0.1s ease-out',
            boxShadow: '0 0 15px rgba(236, 72, 153, 0.15)',
          }}
        />

        {/* Hologram Hexagon / SVG core */}
        <svg
          width="120"
          height="120"
          viewBox="0 0 100 100"
          style={{
            transform: `rotate(${activeProgress * -180}deg)`,
            transition: isDragging ? 'none' : 'transform 0.1s ease-out',
            zIndex: 2,
          }}
        >
          <polygon
            points="50,5 90,25 90,75 50,95 10,75 10,25"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeDasharray="10 5"
          />
          <circle cx="50" cy="50" r="15" fill="none" stroke="#3b82f6" strokeWidth="1" />
        </svg>

        {/* Floating parameters overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: '20px',
            fontSize: '11px',
            color: '#64748b',
            fontWeight: 600,
            letterSpacing: '0.2em',
            display: 'flex',
            gap: '16px',
          }}
        >
          <span>ANG: {percentage * 3.6}°</span>
          <span>VAL: {percentage}</span>
        </div>
      </div>

      {/* Column 2: Interactive Console */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        <div>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 800,
              color: '#3b82f6',
              letterSpacing: '0.25em',
            }}
          >
            INTERAKTYWNA KONTROLA GESTÓW
          </span>
          <h3
            style={{
              fontSize: '28px',
              fontWeight: 800,
              margin: '8px 0 0 0',
              letterSpacing: '-0.02em',
              color: '#f8fafc',
            }}
          >
            Skaner Holo: Drag & Scroll
          </h3>
          <p style={{ fontSize: '15px', color: '#94a3b8', lineHeight: 1.6, marginTop: '16px' }}>
            Ten hologram jest kontrolowany **zarówno przez przewijanie strony, jak i bezpośrednie przeciąganie suwaka**. 
            Przeciągnij poniższy pasek myszką lub przewiń stronę, aby kontrolować parametry obrotu.
          </p>
        </div>

        {/* Drag Slider Track */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              fontWeight: 600,
              color: '#64748b',
            }}
          >
            <span>PRZECIĄGNIJ SUWAK:</span>
            <span style={{ color: isDragging ? '#a855f7' : '#94a3b8', fontWeight: 'bold' }}>
              {isDragging ? 'PRZECIĄGANIE...' : 'BEZCZYNNOŚĆ'}
            </span>
          </div>

          <div
            ref={sliderTrackRef}
            onMouseDown={handleMouseDown}
            style={{
              width: '100%',
              height: '40px',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '20px',
              position: 'relative',
              cursor: 'ew-resize',
              display: 'flex',
              alignItems: 'center',
              padding: '0 4px',
              overflow: 'hidden',
            }}
          >
            {/* Filled bar track */}
            <div
              style={{
                height: '100%',
                width: `${activeProgress * 100}%`,
                background: 'linear-gradient(90deg, rgba(99,102,241,0.1) 0%, rgba(168,85,247,0.2) 100%)',
                position: 'absolute',
                top: 0,
                left: 0,
                pointerEvents: 'none',
              }}
            />

            {/* Draggable Handle */}
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
                position: 'absolute',
                left: `clamp(4px, calc(${activeProgress * 100}% - 16px), calc(100% - 36px))`,
                boxShadow: '0 0 15px rgba(168, 85, 247, 0.5)',
                border: '2px solid #fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: isDragging ? 'none' : 'left 0.1s ease-out',
                pointerEvents: 'none',
              }}
            >
              <div style={{ width: '4px', height: '12px', background: '#fff', borderRadius: '1px' }} />
            </div>
          </div>
        </div>
      </div>
      </section>
    </>
  );
};
export default DragControl;
