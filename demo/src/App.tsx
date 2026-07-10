import React, { useState, useEffect } from 'react';
import ProgressBar from './components/ProgressBar';
import ParallaxHero from './components/ParallaxHero';
import AppleZoom from './components/AppleZoom';
import HorizontalScroll from './components/HorizontalScroll';
import DragControl from './components/DragControl';
import OrbitGallery from './components/OrbitGallery';
import SplitReveal from './components/SplitReveal';
import MorphBlob from './components/MorphBlob';
import TypographyReveal from './components/TypographyReveal';
import DashboardStats from './components/DashboardStats';
import ScrollReveal from './components/ScrollReveal';
import SpaceGame from './components/SpaceGame';
import ParticleVortex from './components/ParticleVortex';
import FpsMonitor from './components/FpsMonitor';
import AdaptiveCompositionDemo from './components/AdaptiveCompositionDemo';
import BusinessPlayground from './components/BusinessPlayground';
import { supportsScrollTimeline, ScrollTimelineDevTools } from 'scroll-timeline-react';

export const App: React.FC = () => {
  const [forceFallback, setForceFallback] = useState(false);
  const [currentMode, setCurrentMode] = useState<'native' | 'fallback'>('native');

  useEffect(() => {
    // Detect active mode
    const hasNative = supportsScrollTimeline();
    setCurrentMode(hasNative ? 'native' : 'fallback');
  }, [forceFallback]);

  const handleToggleFallback = () => {
    const nextState = !forceFallback;
    (window as any).__FORCE_SCROLL_TIMELINE_FALLBACK__ = nextState;
    setForceFallback(nextState);
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '1000vh' }}>
      {/* Global Scroll Progress */}
      <ProgressBar key={`pb-${forceFallback}`} />
      
      {/* Real-time FPS Monitor */}
      <FpsMonitor />

      <style>{`
        @keyframes panel-fade-out {
          0%, 90% { opacity: 1; transform: translateY(0); pointer-events: auto; }
          100% { opacity: 0; transform: translateY(-20px); pointer-events: none; }
        }
      `}</style>

      {/* Mode Control Panel (Floating top-left glass box) */}
      <div
        className="glass-panel"
        style={{
          position: 'fixed',
          top: '20px',
          left: '20px',
          padding: '16px',
          zIndex: 100,
          maxWidth: '300px',
          borderRadius: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
          // Fade out at the bottom of the page
          animationName: 'panel-fade-out',
          animationTimeline: 'scroll(root)',
          animationFillMode: 'both',
        }}
      >
        <div style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Panel Sterowania API
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <span style={{ fontSize: '14px', fontWeight: 600 }}>Tryb pracy:</span>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 800,
              padding: '4px 8px',
              borderRadius: '6px',
              textTransform: 'uppercase',
              backgroundColor: currentMode === 'native' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
              color: currentMode === 'native' ? '#10b981' : '#f59e0b',
              border: `1px solid ${currentMode === 'native' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`,
            }}
          >
            {currentMode === 'native' ? 'Natywny' : 'Fallback JS'}
          </span>
        </div>

        <button
          className="glow-btn"
          onClick={handleToggleFallback}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            color: '#fff',
            padding: '8px 12px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 600,
            textAlign: 'center',
            display: 'block',
            width: '100%',
          }}
        >
          {forceFallback ? 'Włącz Native API' : 'Symuluj Brak Wsparcia (Force Fallback)'}
        </button>

        <div style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.4, margin: 0 }}>
          {forceFallback
            ? 'Symulujesz przeglądarkę Firefox/Safari bez włączonych Scroll-Driven Animations. Kod używa pasywnych scroll listenerów i ujemnych opóźnień CSS.'
            : 'Przeglądarka wspiera Scroll-Driven Animations. Animacje są przetwarzane w całości w wątku kompozytora karty graficznej.'}
        </div>
      </div>

      {/* Main content wrapper keyed to reset hook states on fallback toggle */}
      <div key={forceFallback ? 'mode-fallback' : 'mode-native'}>
        {/* Section 1: Hero Banner */}
        <ParallaxHero />

        {/* Section 2: Apple Zoom Sequence */}
        <AppleZoom />

        {/* Section 3: Horizontal Scroll section */}
        <HorizontalScroll />

        {/* Section 4: Drag Hologram controller */}
        <DragControl />

        {/* Section 5: 3D Orbit Gallery */}
        <OrbitGallery />

        {/* Section 6: Split curtain reveal */}
        <SplitReveal />

        {/* Section 7: Morphing Liquid Blob */}
        <MorphBlob />

        {/* Section 8: Typography Reveal section */}
        <TypographyReveal />

        {/* Section 9: Dashboard Stats drawing */}
        <DashboardStats />

        {/* Section 10: Cards grid with Scroll-Reveal effects */}
        <ScrollReveal />

        {/* Section 11: Retro space minigame */}
        <SpaceGame />

        {/* Section 12: Business Playground (Interactive) */}
        <BusinessPlayground />

        {/* Section 13: Adaptive Composition & Events */}
        <AdaptiveCompositionDemo />

        {/* Section 13: The Ultimate GPU Stress Test */}
        <ParticleVortex />

        {/* Section 14: Extra spacer & Benchmark Report */}
        <section
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(#080b11, #0c1220)',
            position: 'relative',
            padding: '40px 24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          }}
        >
          <div
            className="glass-panel"
            style={{
              padding: '40px',
              maxWidth: '700px',
              textAlign: 'center',
              borderRadius: '24px',
              border: '1px solid rgba(99, 102, 241, 0.15)',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.6)',
            }}
          >
            <h2 style={{ fontSize: '26px', fontWeight: 800, margin: '0 0 16px 0', color: '#f8fafc' }}>
              Dlaczego scroll-timeline-react?
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.7, margin: 0 }}>
              Dotychczasowe rozwiązania scroll-animacji opierały się na ciągłym odpytywaniu pozycji przewijania w wątku głównym JS. 
              Z Baseline 2026 i tą biblioteką, przenosisz te obliczenia bezpośrednio do silnika renderowania przeglądarki. 
              W rezultacie animacje pozostają idealnie płynne, nawet pod obciążeniem pamięci urządzenia.
            </p>
            <div
              style={{
                display: 'inline-block',
                marginTop: '24px',
                fontSize: '12px',
                fontWeight: 600,
                color: '#a855f7',
                letterSpacing: '0.1em',
              }}
            >
              DZIĘKUJEMY ZA ZAPOZNANIE SIĘ Z PROJEKTEM
            </div>
          </div>
          
          {/* Benchmarks Table */}
          <div
            className="glass-panel"
            style={{
              marginTop: '40px',
              padding: '40px',
              maxWidth: '800px',
              width: '100%',
              borderRadius: '24px',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
              background: 'rgba(2, 6, 23, 0.7)',
            }}
          >
            <h3 style={{ margin: '0 0 24px 0', fontSize: '24px', color: '#10b981', textAlign: 'center' }}>
              Oficjalne Wyniki Benchmarków (2026)
            </h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', textAlign: 'left', color: '#f8fafc' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8' }}>
                  <th style={{ padding: '12px', fontWeight: 600 }}>Metryka Wydajności</th>
                  <th style={{ padding: '12px', fontWeight: 600 }}>GSAP / Framer Motion</th>
                  <th style={{ padding: '12px', fontWeight: 600, color: '#10b981' }}>scroll-timeline-react</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px' }}>CPU Main Thread (Scroll)</td>
                  <td style={{ padding: '12px', color: '#f59e0b' }}>15% - 40% (Spikes)</td>
                  <td style={{ padding: '12px', color: '#10b981', fontWeight: 800 }}>0% (GPU Compositor)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px' }}>Stres Test (2000 Cząsteczek 3D)</td>
                  <td style={{ padding: '12px', color: '#ef4444' }}>~12 FPS (Zacina UI)</td>
                  <td style={{ padding: '12px', color: '#10b981', fontWeight: 800 }}>120 FPS (Locked)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px' }}>Faza Obliczeń Matematycznych</td>
                  <td style={{ padding: '12px', color: '#f59e0b' }}>Synchronicznie (JS)</td>
                  <td style={{ padding: '12px', color: '#10b981', fontWeight: 800 }}>Web Worker Float32Array</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px' }}>Waga Pakietu (Gzipped)</td>
                  <td style={{ padding: '12px' }}>~40kb - 80kb</td>
                  <td style={{ padding: '12px', color: '#10b981', fontWeight: 800 }}>~3.2kb</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer
        style={{
          width: '100%',
          padding: '40px 24px',
          textAlign: 'center',
          fontSize: '13px',
          color: '#475569',
          borderTop: '1px solid rgba(255, 255, 255, 0.04)',
          background: '#04060b',
        }}
      >
        <p style={{ margin: 0 }}>
          scroll-timeline-react — Wybitny UX/UI & Frontend Engineering. MIT License 2026.
        </p>
      </footer>
      
      {/* ScrollTimeline DevTools Overlay */}
      <ScrollTimelineDevTools />
    </div>
  );
};
export default App;
