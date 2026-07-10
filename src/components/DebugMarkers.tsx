import React from 'react';

interface DebugMarkersProps {
  inset?: string;
  color?: string;
  label?: string;
}

/**
 * Renders visual neon markers on the screen to help debug `inset` boundaries.
 * Inspired by GSAP's `markers: true`.
 */
export const DebugMarkers: React.FC<DebugMarkersProps> = ({ 
  inset = '0px', 
  color = '#ff0055',
  label = 'DEBUG'
}) => {
  // We use parseInset from our existing utils to get numeric values if possible.
  // parseInset returns { start, end } in pixels if it can parse it relative to window.
  // For simplicity in React without layout thrashing, we'll just use CSS `calc` 
  // since `inset` might be '10%' or '100px'.
  
  const parts = inset.split(' ').filter(Boolean);
  const start = parts[0] || '0px';
  const end = parts[1] || start;

  return (
    <>
      {/* START MARKER (Bottom of the animation zone, corresponding to first inset value) */}
      <div style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: start,
        height: '1px',
        backgroundColor: color,
        zIndex: 99999,
        pointerEvents: 'none',
        opacity: 0.8,
        borderBottom: `1px dashed ${color}`
      }}>
        <span style={{
          position: 'absolute',
          right: '10px',
          bottom: '2px',
          color,
          fontSize: '11px',
          fontFamily: 'monospace',
          fontWeight: 'bold',
          background: 'rgba(0,0,0,0.7)',
          padding: '2px 4px',
          borderRadius: '3px'
        }}>
          {label} START ({start})
        </span>
      </div>

      {/* END MARKER (Top of the animation zone, corresponding to second inset value) */}
      <div style={{
        position: 'fixed',
        left: 0,
        right: 0,
        top: end,
        height: '1px',
        backgroundColor: color,
        zIndex: 99999,
        pointerEvents: 'none',
        opacity: 0.8,
        borderTop: `1px dashed ${color}`
      }}>
        <span style={{
          position: 'absolute',
          right: '10px',
          top: '2px',
          color,
          fontSize: '11px',
          fontFamily: 'monospace',
          fontWeight: 'bold',
          background: 'rgba(0,0,0,0.7)',
          padding: '2px 4px',
          borderRadius: '3px'
        }}>
          {label} END ({end})
        </span>
      </div>
    </>
  );
};
