import React, { useState } from 'react';
import { Reveal, ScrollParticles, MouseParallax } from 'scroll-timeline-react';

const ParticleVortex: React.FC = () => {
  const [isSimulatingLag, setIsSimulatingLag] = useState(false);

  // Main Thread Blocker to prove the decoupling
  React.useEffect(() => {
    let active = isSimulatingLag;
    let req: number;
    const blockThread = () => {
      if (!active) return;
      const t0 = performance.now();
      // Block the main thread for 40ms out of every 16ms frame (extreme stutter)
      while (performance.now() - t0 < 40) {
        // burn CPU
      }
      req = requestAnimationFrame(blockThread);
    };
    if (active) {
      req = requestAnimationFrame(blockThread);
    }
    return () => {
      active = false;
      cancelAnimationFrame(req);
    }
  }, [isSimulatingLag]);

  return (
    <section style={{ position: 'relative', background: '#010103', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      {/* 
        This is the Magic! 
        One single component replacing 500 lines of WebWorker & GLSL boilerplate.
      */}
      <ScrollParticles 
        count={1000000} 
        theme="elemental" 
        particleSize={1.5}
        speed={1.5}
        showFPS={true}
        style={{ height: '800vh' }}
      >
        
        {/* Narrator Text Layers */}
        <div style={{ position: 'absolute', top: '100vh', left: '10%', width: '80%', textAlign: 'center' }}>
          <MouseParallax strength={30} lerp={0.05}>
            <Reveal preset="fade-up">
              <h2 style={{ fontSize: '5rem', fontWeight: '900', color: 'white', textShadow: '0 10px 30px rgba(0,0,0,1)', margin: 0 }}>
                1,000,000 Cząsteczek
              </h2>
              <p style={{ fontSize: '1.8rem', color: '#93c5fd', textShadow: '0 4px 10px rgba(0,0,0,0.8)' }}>
                Płynne symulacje FBM całkowicie zrzucone na GPU
              </p>
            </Reveal>
          </MouseParallax>
        </div>
        
        <div style={{ position: 'absolute', top: '300vh', left: '10%', width: '80%', textAlign: 'center' }}>
          <MouseParallax strength={-40} lerp={0.1}>
            <Reveal preset="scale-up">
              <h2 style={{ fontSize: '5rem', fontWeight: '900', color: '#fb923c', textShadow: '0 10px 30px rgba(0,0,0,1)', margin: 0 }}>
                Scroll-Driven Shaders
              </h2>
              <p style={{ fontSize: '1.8rem', color: '#fdba74', textShadow: '0 4px 10px rgba(0,0,0,0.8)' }}>
                Scroll napędza czas i przestrzeń, transformując Wodę w Ogień, rzucając Iskry.
              </p>
            </Reveal>
          </MouseParallax>
        </div>

        <div style={{ position: 'absolute', top: '500vh', left: '10%', width: '80%', textAlign: 'center' }}>
          <MouseParallax strength={50} lerp={0.08}>
            <Reveal preset="slide-right">
              <h2 style={{ fontSize: '5rem', fontWeight: '900', color: '#e879f9', textShadow: '0 10px 30px rgba(0,0,0,1)', margin: 0 }}>
                Zero Main-Thread Jank
              </h2>
              <p style={{ fontSize: '1.8rem', color: '#f0abfc', textShadow: '0 4px 10px rgba(0,0,0,0.8)' }}>
                Użyj panelu obok by zamrozić Reacta. Animacje z ScrollParticles przetrwają!
              </p>
            </Reveal>
          </MouseParallax>
        </div>

        <div style={{ position: 'absolute', top: '700vh', left: '10%', width: '80%', textAlign: 'center' }}>
          <MouseParallax strength={-30} lerp={0.05}>
            <Reveal preset="blur-in">
              <h2 style={{ fontSize: '5rem', fontWeight: '900', color: '#a78bfa', textShadow: '0 10px 30px rgba(0,0,0,1)', margin: 0 }}>
                Master UX & Architecture
              </h2>
              <p style={{ fontSize: '1.8rem', color: '#c4b5fd', textShadow: '0 4px 10px rgba(0,0,0,0.8)' }}>
                ScrollTimelineReact otwiera drzwi do ostatecznego web-storytellingu.
              </p>
            </Reveal>
          </MouseParallax>
        </div>
      </ScrollParticles>

      {/* Benchmark Overlay fixed to Right Side */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(20px)',
        padding: '24px 32px',
        borderRadius: '16px',
        border: '1px solid rgba(255,255,255,0.15)',
        color: 'white',
        fontFamily: 'monospace',
        zIndex: 99999,
        boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        minWidth: '300px'
      }}>
        <div style={{ fontSize: '13px', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '3px' }}>
          ScrollParticles DX
        </div>
        
        <div style={{ marginTop: '16px' }}>
          <div style={{ fontSize: '12px', color: '#a1a1aa', marginBottom: '12px', lineHeight: '1.4' }}>
            <strong>Experiment: Prove Decoupling.</strong><br/>
            This button executes an infinite loop to block the Main Thread completely (Simulating extreme React lag).
          </div>
          <button
            onClick={() => setIsSimulatingLag(p => !p)}
            style={{
              width: '100%',
              padding: '12px',
              background: isSimulatingLag ? '#ef4444' : 'rgba(255,255,255,0.1)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontFamily: 'inherit',
              transition: 'background 0.2s',
              animation: isSimulatingLag ? 'pulse 1s infinite' : 'none'
            }}
          >
            {isSimulatingLag ? '🛑 MAIN THREAD BLOCKED!' : '🔥 BLOCK MAIN THREAD'}
          </button>
          <style>
            {`
              @keyframes pulse {
                0% { opacity: 1; }
                50% { opacity: 0.5; }
                100% { opacity: 1; }
              }
            `}
          </style>
        </div>
      </div>
    </section>
  );
};

export default ParticleVortex;
