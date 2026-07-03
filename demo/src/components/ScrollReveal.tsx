import React, { useRef } from 'react';
import { Reveal, useAnimationProgress } from 'scroll-timeline-react';

interface CardProps {
  index: number;
  title: string;
  description: string;
  gradient: string;
}

const RevealCard: React.FC<CardProps> = ({ index, title, description, gradient }) => {
  // Track progress in JS for the percentage tracker and border bar
  const cardRef = useRef<HTMLDivElement>(null);
  const progress = useAnimationProgress(cardRef);
  const percentage = Math.round(progress * 100);

  return (
    <Reveal
      ref={cardRef}
      preset="scale-in"
      inset="10% 20%"
      className="anim-reveal-card glass-panel"
      style={{
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '16px',
        height: '280px',
      }}
    >
      {/* Decorative colored glow in corner */}
      <div
        style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '120px',
          height: '120px',
          background: gradient,
          filter: 'blur(40px)',
          opacity: 0.3,
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          background: gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          fontSize: '16px',
          color: '#fff',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
        }}
      >
        0{index}
      </div>

      <h3 style={{ fontSize: '20px', fontWeight: 600, margin: '8px 0 0 0', color: '#f8fafc' }}>
        {title}
      </h3>
      <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, lineHeight: 1.6 }}>
        {description}
      </p>

      {/* Real-time JS Progress stats */}
      <div
        style={{
          marginTop: 'auto',
          paddingTop: '16px',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          color: '#64748b',
          letterSpacing: '0.05em',
        }}
      >
        <span>STAN ANIMACJI:</span>
        <span style={{ fontWeight: 800, color: '#f43f5e' }}>{percentage}%</span>
      </div>

      {/* Interactive border loader */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: '3px',
          width: `${percentage}%`,
          background: gradient,
          transition: 'width 0.05s ease-out',
        }}
      />
    </Reveal>
  );
};

export const ScrollReveal: React.FC = () => {
  const cards = [
    {
      title: 'Compositor Thread Execution',
      description: 'Animacja działa w całości w wątku kompozytora karty graficznej. Brak obciążeń procesora dla głównego wątku JS.',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    },
    {
      title: 'Inteligentny Fallback',
      description: 'Firefox i starsze przeglądarki automatycznie przełączają się w tryb płynnych zmiennych CSS bez zapychania interfejsu.',
      gradient: 'linear-gradient(135deg, #a855f7 0%, #6d28d9 100%)',
    },
    {
      title: 'Lekka Architektura',
      description: 'Zbudowany z myślą o zerowej ilości zależności zewnętrznych. Twoja aplikacja pozostaje lekka, szybka i nowoczesna.',
      gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
    },
    {
      title: 'React 18 & 19 Ready',
      description: 'Pełna zgodność z najnowszymi standardami React, włączając bezpieczne renderowanie po stronie serwera (SSR) i hydrację.',
      gradient: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
    },
    {
      title: 'Zero Layout Jank',
      description: 'Zintegrowany z interfejsami ResizeObserver i IntersectionObserver dla automatycznej adaptacji do zmian rozmiaru.',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)',
    },
    {
      title: 'Deklaratywne Style',
      description: 'Zwraca gotowe obiekty stylów CSS bezpośrednio kompatybilne z atrybutem style={} w React. Czysto i czytelnie.',
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    },
  ];

  return (
    <section
      id="reveal-section"
      style={{
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '100px 24px',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '32px', fontWeight: 800, margin: '0 0 16px 0' }}>
          Efekty Ujawniania <span className="gradient-text">(Reveal-on-Scroll)</span>
        </h2>
        <p style={{ color: '#64748b', maxWidth: '600px', margin: '0 auto', fontSize: '16px', lineHeight: 1.6 }}>
          Poniższe karty wjeżdżają i skalują się na bazie natywnego <code>ViewTimeline</code>. Przewiń stronę w dół i w górę, aby zobaczyć ich zachowanie.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px',
          width: '100%',
        }}
      >
        {cards.map((card, idx) => (
          <RevealCard
            key={idx}
            index={idx + 1}
            title={card.title}
            description={card.description}
            gradient={card.gradient}
          />
        ))}
      </div>
    </section>
  );
};
export default ScrollReveal;
