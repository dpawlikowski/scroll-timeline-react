import React, { useEffect, useState } from 'react';
import { ScrollEngine } from '../utils/engine';

export const ScrollTimelineDevTools: React.FC = () => {
  const [activeElements, setActiveElements] = useState<HTMLElement[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState<{time: string, msg: string}[]>([]);

  useEffect(() => {
    // Ping the ScrollEngine periodically to get active elements
    const interval = setInterval(() => {
      if (isOpen) {
        const elements = ScrollEngine.getActiveElements();
        setActiveElements([...elements]);
      }
    }, 500);

    // Initial log
    addLog('DevTools Initialized. WeakMap Tracking Active.');

    return () => clearInterval(interval);
  }, [isOpen]);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [{time, msg}, ...prev].slice(0, 10)); // Keep last 10
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed', bottom: '20px', right: '20px', zIndex: 999999,
          background: '#000', color: '#0f0', border: '1px solid #0f0',
          padding: '8px 12px', borderRadius: '8px', cursor: 'pointer',
          fontFamily: 'monospace', fontWeight: 'bold'
        }}
      >
        <span style={{ fontSize: '16px', marginRight: '6px' }}>⚙️</span>
        DevTools
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed', bottom: '20px', right: '20px', width: '380px', maxHeight: '500px',
      background: 'rgba(10,10,15,0.95)', border: '1px solid #333', borderRadius: '12px',
      backdropFilter: 'blur(10px)', color: '#fff', fontFamily: 'monospace', fontSize: '12px',
      zIndex: 999999, display: 'flex', flexDirection: 'column', boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
      overflow: 'hidden'
    }}>
      <div style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        padding: '12px 16px', background: '#111', borderBottom: '1px solid #333'
      }}>
        <strong style={{ color: '#0f0' }}>ScrollTimeline DevTools</strong>
        <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }}>✖</button>
      </div>

      <div style={{ padding: '16px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '16px' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#a1a1aa', textTransform: 'uppercase' }}>Active Timelines (WeakMap)</h4>
          {activeElements.length === 0 ? (
            <div style={{ color: '#666' }}>No active elements tracked.</div>
          ) : (
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {activeElements.map((el, i) => {
                const meta = ScrollEngine.getMeta(el);
                return (
                  <li key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={{ color: '#60a5fa' }}>{el.tagName.toLowerCase()}{el.id ? '#'+el.id : ''}</span>
                    <span style={{ color: '#c084fc' }}>{meta?.name || 'anonymous'}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div>
          <h4 style={{ margin: '0 0 8px 0', color: '#a1a1aa', textTransform: 'uppercase' }}>Event History</h4>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {logs.map((log, i) => (
              <li key={i} style={{ display: 'flex', gap: '8px', padding: '4px 0', opacity: 1 - (i * 0.1) }}>
                <span style={{ color: '#666' }}>[{log.time}]</span>
                <span style={{ color: '#fff' }}>{log.msg}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
