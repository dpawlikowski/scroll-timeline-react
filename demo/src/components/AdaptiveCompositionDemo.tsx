import React from 'react';
import { useAdaptiveTimeline, Sequence } from 'scroll-timeline-react';

export const AdaptiveCompositionDemo: React.FC = () => {
  // Uses IndexedDB to track how many times this specific component was rendered
  // Will accelerate animations or change content based on visits.
  const { playCount, isVeteran, speedMultiplier, isReady } = useAdaptiveTimeline({
    key: 'hero-composition-v1',
    threshold: 3
  });

  if (!isReady) return null; // Wait for DB

  return (
    <section style={{ 
      position: 'relative', 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom, #0f172a, #1e1b4b)',
      paddingTop: '20vh'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '10vh' }}>
        <h2 style={{ fontSize: '3rem', color: '#f8fafc', margin: 0 }}>
          Złożone Kompozycje (Adaptive UX)
        </h2>
        <p style={{ color: '#94a3b8', fontSize: '1.2rem', maxWidth: '600px', margin: '20px auto' }}>
          Twój system wie, ile razy widziałeś tę sekcję. Wartość z IndexedDB: <strong>{playCount}</strong>.
          <br/>
          {isVeteran 
            ? <span style={{ color: '#fb923c' }}>Jesteś weteranem! Odtwarzam superszybką ścieżkę (Calm Interface).</span>
            : <span style={{ color: '#38bdf8' }}>Jesteś tu nowy. Pokazuję pełną animację.</span>
          }
        </p>
      </div>

      {/* Sequence component orchestrates multiple animations over the scroll range */}
      <Sequence 
        items={[
          {
            id: 'step-1',
            range: [0, 0.33],
            component: (
              <div style={{ 
                padding: '40px', background: 'rgba(255,255,255,0.05)', 
                borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ color: '#818cf8', fontSize: '2rem', margin: 0 }}>Faza 1: Rozpoznanie</h3>
                <p style={{ color: '#cbd5e1' }}>Ta karta pojawia się na początku scrolla.</p>
              </div>
            )
          },
          {
            id: 'step-2',
            range: [0.33, 0.66],
            component: (
              <div style={{ 
                padding: '40px', background: 'rgba(255,255,255,0.05)', 
                borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ color: '#c084fc', fontSize: '2rem', margin: 0 }}>Faza 2: Adaptacja</h3>
                <p style={{ color: '#cbd5e1' }}>Mnożnik prędkości w tej fazie wynosi {speedMultiplier}x.</p>
              </div>
            )
          },
          {
            id: 'step-3',
            range: [0.66, 1.0],
            component: (
              <div style={{ 
                padding: '40px', background: 'rgba(255,255,255,0.05)', 
                borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ color: '#f472b6', fontSize: '2rem', margin: 0 }}>Faza 3: Zakończenie</h3>
                <p style={{ color: '#cbd5e1' }}>Ostatnia faza kompozycji kończy proces.</p>
              </div>
            )
          }
        ]}
      />
    </section>
  );
};

export default AdaptiveCompositionDemo;
