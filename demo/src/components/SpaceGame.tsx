import React, { useState, useEffect, useRef } from 'react';

interface Asteroid {
  id: number;
  x: number; // percentage (0 - 100)
  y: number; // percentage (0 - 100)
  speed: number;
  size: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  speed: number;
  color: string;
}

export const SpaceGame: React.FC = () => {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [playerX, setPlayerX] = useState(50); // player center percentage (0-100)
  const [asteroids, setAsteroids] = useState<Asteroid[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isHit, setIsHit] = useState(false);

  const gameAreaRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | null>(null);
  const asteroidIdRef = useRef(0);
  const particleIdRef = useRef(0);

  // Ship dimension constraints
  const shipWidth = 8; // percent of width
  const shipHeight = 10; // percent of height

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setAsteroids([]);
    setParticles([]);
    setPlayerX(50);
    setIsHit(false);
  };

  const createExplosion = (x: number, y: number) => {
    const colors = ['#f43f5e', '#a855f7', '#3b82f6', '#ec4899', '#f59e0b'];
    const newParticles: Particle[] = [];
    for (let i = 0; i < 20; i++) {
      newParticles.push({
        id: particleIdRef.current++,
        x,
        y,
        angle: Math.random() * Math.PI * 2,
        speed: 2 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    setParticles(newParticles);
  };

  // Game loop
  const updateGame = () => {
    if (gameState !== 'playing') return;

    // 1. Spawn asteroids
    if (Math.random() < 0.04) {
      setAsteroids((prev) => [
        ...prev,
        {
          id: asteroidIdRef.current++,
          x: Math.random() * 90 + 5,
          y: -10,
          speed: 1.5 + Math.random() * 2 + score * 0.05, // gets faster as score increases
          size: 15 + Math.random() * 20,
        },
      ]);
    }

    // 2. Move asteroids and check collisions
    setAsteroids((prev) => {
      const remaining: Asteroid[] = [];
      let collision = false;

      for (const ast of prev) {
        const nextY = ast.y + ast.speed;

        // Collision bounds checking
        const playerYStart = 85;
        const playerYEnd = 95;

        const xOverlap = Math.abs(ast.x - playerX) < (ast.size / 6) + (shipWidth / 2);
        const yOverlap = nextY > playerYStart && nextY < playerYEnd + 5;

        if (xOverlap && yOverlap) {
          collision = true;
        }

        if (nextY < 105) {
          remaining.push({ ...ast, y: nextY });
        } else {
          // Successfully dodged
          setScore((s) => s + 1);
        }
      }

      if (collision) {
        setIsHit(true);
        createExplosion(playerX, 90);
        setGameState('gameover');
        if (score > highScore) setHighScore(score);
      }

      return remaining;
    });

    // 3. Update explosion particles
    setParticles((prev) =>
      prev
        .map((p) => ({
          ...p,
          x: p.x + Math.cos(p.angle) * p.speed * 0.3,
          y: p.y + Math.sin(p.angle) * p.speed * 0.3,
          speed: p.speed * 0.95, // deceleration
        }))
        .filter((p) => p.speed > 0.2)
    );

    requestRef.current = requestAnimationFrame(updateGame);
  };

  useEffect(() => {
    if (gameState === 'playing') {
      requestRef.current = requestAnimationFrame(updateGame);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState, playerX, score]);

  // Player controls via mouse movement over game zone
  const handleMouseMove = (e: React.MouseEvent) => {
    if (gameState !== 'playing' || !gameAreaRef.current) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const relativeX = ((e.clientX - rect.left) / rect.width) * 100;
    setPlayerX(Math.max(4, Math.min(96, relativeX)));
  };

  return (
    <section
      style={{
        width: '100%',
        maxWidth: '900px',
        margin: '0 auto',
        padding: '80px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        background: '#040712',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <span
          style={{
            fontSize: '12px',
            fontWeight: 800,
            color: '#ec4899',
            letterSpacing: '0.25em',
          }}
        >
          INTERAKTYWNA ROZRYWKA
        </span>
        <h2 style={{ fontSize: '32px', fontWeight: 800, margin: '8px 0', color: '#f8fafc' }}>
          Retro Arcade: <span className="gradient-text">Space Dodger</span>
        </h2>
        <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
          Najedź myszką na obszar gry, aby sterować statkiem. Unikaj spadających meteorów!
        </p>
      </div>

      {/* Main Arcade Frame Container */}
      <div
        ref={gameAreaRef}
        onMouseMove={handleMouseMove}
        className={`glass-panel ${isHit ? 'screen-shake' : ''}`}
        style={{
          width: '100%',
          height: '380px',
          border: '2px solid rgba(99, 102, 241, 0.25)',
          borderRadius: '24px',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#020205',
          cursor: 'none', // Hide standard cursor inside game
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), inset 0 0 50px rgba(99, 102, 241, 0.1)',
        }}
      >
        {/* Animated Cyber Portal background vortex */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '600px',
            height: '600px',
            transform: 'translate(-50%, -50%)',
            backgroundImage: 'radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, transparent 60%), repeating-conic-gradient(from 0deg, transparent 0deg 30deg, rgba(236, 72, 153, 0.02) 30deg 60deg)',
            animation: 'spin 30s linear infinite',
            borderRadius: '50%',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        {/* Space Star Dust Particles (moving down) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: 'radial-gradient(#fff 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '100px 100px, 60px 60px',
            animation: 'starScroll 4s linear infinite',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        {gameState === 'idle' && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '20px',
              zIndex: 10,
              background: 'rgba(2, 2, 5, 0.8)',
            }}
          >
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f8fafc', margin: 0, letterSpacing: '0.1em' }}>
              PRZYGOTUJ SIĘ
            </h3>
            <button
              onClick={startGame}
              className="glow-btn"
              style={{
                padding: '12px 32px',
                borderRadius: '12px',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                background: 'rgba(168, 85, 247, 0.1)',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              START GAME
            </button>
            <span style={{ fontSize: '12px', color: '#64748b' }}>HIGH SCORE: {highScore}</span>
          </div>
        )}

        {gameState === 'gameover' && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              zIndex: 10,
              background: 'rgba(244, 63, 94, 0.15)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <h3 style={{ fontSize: '40px', fontWeight: 800, color: '#f43f5e', margin: 0, letterSpacing: '0.15em', animation: 'pulse 1s infinite' }}>
              GAME OVER
            </h3>
            <span style={{ fontSize: '18px', color: '#f8fafc', fontWeight: 600 }}>SCORE: {score}</span>
            <button
              onClick={startGame}
              className="glow-btn"
              style={{
                padding: '10px 24px',
                borderRadius: '8px',
                border: '1px solid #f43f5e',
                background: 'rgba(244, 63, 94, 0.2)',
                color: '#fff',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              ZAGRAJ PONOWNIE
            </button>
          </div>
        )}

        {/* The Spaceship Player */}
        {gameState !== 'idle' && !isHit && (
          <div
            style={{
              position: 'absolute',
              bottom: '5%',
              left: `${playerX}%`,
              width: '40px',
              height: '40px',
              transform: 'translateX(-50%)',
              zIndex: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Spaceship neon core (SVG) */}
            <svg width="40" height="35" viewBox="0 0 40 35">
              <path
                d="M20,0 L38,28 L27,24 L20,32 L13,24 L2,28 Z"
                fill="#3b82f6"
                stroke="#60a5fa"
                strokeWidth="2"
                style={{
                  filter: 'drop-shadow(0 0 8px #3b82f6)',
                }}
              />
              {/* Cockpit */}
              <circle cx="20" cy="16" r="4" fill="#38bdf8" />
            </svg>
            {/* Thruster exhaust flame animation */}
            <div
              style={{
                width: '6px',
                height: '12px',
                backgroundColor: '#f59e0b',
                boxShadow: '0 0 10px #ef4444',
                borderRadius: '50%',
                animation: 'firePulse 0.15s infinite alternate',
              }}
            />
          </div>
        )}

        {/* Falling Asteroids */}
        {asteroids.map((ast) => (
          <div
            key={ast.id}
            style={{
              position: 'absolute',
              top: `${ast.y}%`,
              left: `${ast.x}%`,
              transform: `translate(-50%, -50%) rotate(${ast.y * 3}deg)`,
              width: `${ast.size}px`,
              height: `${ast.size}px`,
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="100%" height="100%" viewBox="0 0 40 40">
              <polygon
                points="20,2 35,10 38,28 20,38 2,28 5,10"
                fill="#1e1b4b"
                stroke="#f43f5e"
                strokeWidth="2"
                style={{
                  filter: 'drop-shadow(0 0 6px #f43f5e)',
                }}
              />
              <line x1="12" y1="12" x2="28" y2="28" stroke="rgba(244, 63, 94, 0.4)" strokeWidth="1.5" />
              <line x1="28" y1="12" x2="12" y2="28" stroke="rgba(244, 63, 94, 0.4)" strokeWidth="1.5" />
            </svg>
          </div>
        ))}

        {/* Explosion Particles */}
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: '8px',
              height: '8px',
              backgroundColor: p.color,
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              boxShadow: `0 0 8px ${p.color}`,
              zIndex: 5,
            }}
          />
        ))}

        {/* HUD Overlay */}
        {gameState === 'playing' && (
          <div
            style={{
              position: 'absolute',
              top: '20px',
              left: '24px',
              right: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              zIndex: 2,
              fontFamily: 'monospace',
              fontSize: '16px',
              fontWeight: 'bold',
              color: '#3b82f6',
              textShadow: '0 0 5px rgba(59, 130, 246, 0.6)',
            }}
          >
            <span>SCORE: {score}</span>
            <span style={{ color: '#ec4899' }}>LEVEL: {Math.floor(score / 15) + 1}</span>
          </div>
        )}
      </div>

      {/* Embedded CSS rules for minigame specific animations */}
      <style>{`
        @keyframes starScroll {
          from { background-position: 0 0, 0 0; }
          to { background-position: 0 400px, 0 200px; }
        }
        @keyframes firePulse {
          from { transform: scaleY(1); opacity: 0.9; }
          to { transform: scaleY(1.8); opacity: 0.6; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.7; }
        }
        .screen-shake {
          animation: shake 0.3s cubic-bezier(.36,.07,.19,.97) both;
        }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
      `}</style>
    </section>
  );
};
export default SpaceGame;
