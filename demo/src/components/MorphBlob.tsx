import React, { useRef, useEffect, useState } from 'react';
import { useViewTimeline, useAnimationProgress } from 'scroll-timeline-react';

const morphWorkerCode = `
self.addEventListener('message', (e) => {
  const progress = e.data.progress;
  if (typeof progress === 'number') {
    const numPoints = 30;
    const centerX = 50;
    const centerY = 50;
    const baseRadius = 30;
    
    let path = '';
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (i / numPoints) * Math.PI * 2;
      
      const wave1 = Math.sin(angle * 3 + progress * Math.PI * 4) * 6;
      const wave2 = Math.cos(angle * 5 - progress * Math.PI * 2) * 4;
      const wave3 = Math.sin(angle * 7 + progress * Math.PI * 6) * 2;
      const chaos = Math.random() * (progress * 5);
      
      const radius = baseRadius + wave1 + wave2 + wave3 + chaos;
      
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      if (i === 0) {
        path += \`M \${x} \${y} \`;
      } else {
        path += \`L \${x} \${y} \`;
      }
    }
    path += 'Z';
    
    let dummy = 0;
    for (let j = 0; j < 500000; j++) {
      dummy += Math.sqrt(j);
    }
    
    self.postMessage({ path, dummy });
  }
});
`;

export const MorphBlob: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const [svgPath, setSvgPath] = useState("M50,5 C25,5 5,25 5,50 C5,75 25,95 50,95 C75,95 95,75 95,50 C95,25 75,5 50,5 Z");
  const [workerStatus, setWorkerStatus] = useState<'idle' | 'calculating'>('idle');

  const { ref: viewRef, subjectStyle, targetStyle } = useViewTimeline({
    axis: 'block',
    inset: '0% 0%',
  });

  const progress = useAnimationProgress(sectionRef);
  const percentage = Math.round(progress * 100);

  useEffect(() => {
    // Initialize Web Worker using Blob URL
    const blob = new Blob([morphWorkerCode], { type: 'application/javascript' });
    workerRef.current = new Worker(URL.createObjectURL(blob));
    
    workerRef.current.onmessage = (e) => {
      const { path } = e.data;
      if (path) {
        setSvgPath(path);
        // Keep "calculating" status visible for at least 150ms so user can see it
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = window.setTimeout(() => {
          setWorkerStatus('idle');
        }, 150);
      }
    };

    return () => {
      workerRef.current?.terminate();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    // Send progress to worker for heavy math calculation
    if (workerRef.current) {
      setWorkerStatus('calculating');
      workerRef.current.postMessage({ progress });
    }
  }, [progress]);

  return (
    <section
      ref={(node) => {
        (sectionRef as any).current = node;
        viewRef(node);
      }}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: '#030408',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        ...subjectStyle,
      }}
    >
      {/* Morphing Liquid SVG in Background */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          zIndex: 1,
          opacity: 0.35,
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      >
        <svg
          viewBox="0 0 100 100"
          width="100%"
          height="100%"
          style={{
            filter: 'blur(20px)',
          }}
        >
          <defs>
            <linearGradient id="blobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          <path
            className="anim-blob-liquid"
            fill="url(#blobGrad)"
            d={svgPath}
            style={{
              willChange: 'd',
              transition: 'd 0.1s linear',
              ...targetStyle,
            }}
          />
        </svg>
      </div>

      {/* Floating text content on top of blob */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '800px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        <span
          style={{
            fontSize: '12px',
            fontWeight: 800,
            color: '#ec4899',
            letterSpacing: '0.3em',
          }}
        >
          ORGANICZNA PŁYNNOŚĆ KSZTAŁTÓW
        </span>
        <h2
          style={{
            fontSize: 'clamp(28px, 4.5vw, 48px)',
            fontWeight: 800,
            lineHeight: 1.1,
            margin: 0,
            letterSpacing: '-0.02em',
            color: '#f8fafc',
          }}
        >
          Płynne Przejścia <br />
          <span className="gradient-text">Morphing SVG Blob</span>
        </h2>
        <p
          style={{
            fontSize: '16px',
            color: '#94a3b8',
            lineHeight: 1.7,
            margin: 0,
            maxWidth: '620px',
          }}
        >
          Poniższy rozmyty kształt w tle zmienia swoje współrzędne wektorowe SVG 
          w zależności od pozycji scrolla. Pozwala to na tworzenie organicznych, 
          "płynnych" tła (liquid background effects) o najwyższej wydajności.
        </p>

        <div
          style={{
            fontSize: '13px',
            color: '#64748b',
            fontWeight: 600,
            letterSpacing: '0.05em',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span>PRZEKSZTAŁCENIE WEKTORA (WEB WORKER):</span>
          <span style={{ color: '#a855f7', fontWeight: 800 }}>{percentage}%</span>
          <span
            style={{
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '10px',
              background: workerStatus === 'calculating' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)',
              color: workerStatus === 'calculating' ? '#ef4444' : '#22c55e',
            }}
          >
            {workerStatus === 'calculating' ? 'OBLICZANIE...' : 'IDLE'}
          </span>
        </div>
      </div>
    </section>
  );
};
export default MorphBlob;
