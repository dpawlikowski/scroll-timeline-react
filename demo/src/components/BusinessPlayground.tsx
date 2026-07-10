import React, { useState, useCallback } from 'react';
import {
  Reveal,
  Parallax,
  DiscreteReveal,
  useViewTimeline,
  useScrollEvent,
  useScrollCSSVar,
  ImageSequence,
  StickyHorizontalScroll,
  SmartHeader,
} from 'scroll-timeline-react';

/* ─── Playground Controls ──────────────────────────────────────────────── */

const Select: React.FC<{ label: string; value: string; options: string[]; onChange: (v: string) => void }> = ({ label, value, options, onChange }) => (
  <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: '#94a3b8' }}>
    {label}
    <select value={value} onChange={e => onChange(e.target.value)} style={{ background: '#1e293b', color: '#f8fafc', border: '1px solid #334155', borderRadius: 6, padding: '6px 8px', fontSize: 12 }}>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </label>
);

const Slider: React.FC<{ label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void }> = ({ label, value, min, max, step = 1, onChange }) => (
  <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: '#94a3b8' }}>
    {label}: <strong style={{ color: '#f8fafc' }}>{value}</strong>
    <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} style={{ accentColor: '#6366f1' }} />
  </label>
);

const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
  <pre style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8, padding: 12, fontSize: 11, lineHeight: 1.6, color: '#94a3b8', overflowX: 'auto', margin: '12px 0 0' }}>
    <code>{code}</code>
  </pre>
);

/* ─── 1. LANDING PAGE: Scroll-Reveal Sections ──────────────────────────── */

const LandingPageDemo: React.FC = () => {
  const [preset, setPreset] = useState<string>('fade-up');
  const [inset, setInset] = useState('10% 20%');
  const [easing, setEasing] = useState('linear');

  const cards = [
    { title: '🚀 Ship Faster', desc: 'Zero-config scroll animations. Import, use, deploy. No scroll listeners to manage.' },
    { title: '⚡ 60fps Guaranteed', desc: 'Animations run on the GPU compositor thread. Your React renders cannot break them.' },
    { title: '📦 3.2KB Gzipped', desc: 'Import only what you use. Tree-shaking drops everything else automatically.' },
    { title: '♿ Accessible', desc: 'Respects prefers-reduced-motion. SSR safe. Semantic HTML preserved.' },
  ];

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12, marginBottom: 24, padding: 16, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
        <Select label="Preset" value={preset} options={['fade-up', 'scale-in', 'slide-right', 'slide-left', 'blur-reveal', 'zoom-out', 'rotate-in', 'flip-x', 'flip-y', 'bounce', 'swing', 'pulse']} onChange={setPreset} />
        <Select label="Inset" value={inset} options={['10% 20%', '0% 0%', '20% 30%', '5% 10%']} onChange={setInset} />
        <Select label="Easing" value={easing} options={['linear', 'ease-in-out', 'ease-out', 'cubic-bezier(0.16, 1, 0.3, 1)']} onChange={setEasing} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
        {cards.map((card, i) => (
          <Reveal key={`${preset}-${i}`} preset={preset as any} inset={inset} easing={easing}>
            <div className="glass-panel" style={{ padding: 24, borderRadius: 16, border: '1px solid rgba(99,102,241,0.15)' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{card.title}</div>
              <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, margin: 0 }}>{card.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <CodeBlock code={`import { Reveal } from 'scroll-timeline-react';

<Reveal preset="${preset}" inset="${inset}" easing="${easing}">
  <div className="card">Your content here</div>
</Reveal>`} />
    </div>
  );
};

/* ─── 2. E-COMMERCE: Product Showcase with Parallax ────────────────────── */

const EcommerceDemo: React.FC = () => {
  const [speed, setSpeed] = useState(0.5);
  const [layers, setLayers] = useState(3);

  const products = [
    { name: 'Pro Headphones', price: '$349', color: '#818cf8' },
    { name: 'Smart Watch', price: '$499', color: '#f472b6' },
    { name: 'Wireless Speaker', price: '$199', color: '#34d399' },
  ];

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12, marginBottom: 24, padding: 16, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
        <Slider label="Parallax Speed" value={speed} min={0.1} max={2} step={0.1} onChange={setSpeed} />
        <Slider label="Number of layers" value={layers} min={1} max={5} step={1} onChange={setLayers} />
      </div>

      <div style={{ position: 'relative', minHeight: 400, overflow: 'hidden', borderRadius: 16, background: 'linear-gradient(135deg, #1e1b4b, #0f172a)' }}>
        {Array.from({ length: layers }).map((_, i) => (
          <Parallax key={`layer-${i}-${speed}`} speed={speed * (i + 1) * 0.3} style={{ position: i === 0 ? 'relative' : 'absolute', top: 0, left: 0, width: '100%', padding: '40px 24px' }}>
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
              {products.map((p, j) => (
                <div key={j} style={{
                  padding: 24, borderRadius: 16, width: 200, textAlign: 'center',
                  background: `rgba(255,255,255,${0.03 + i * 0.02})`,
                  border: `1px solid ${p.color}33`,
                  transform: `scale(${1 - i * 0.1})`,
                  opacity: 1 - i * 0.2,
                }}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>🎧</div>
                  <div style={{ color: p.color, fontWeight: 700, fontSize: 16 }}>{p.name}</div>
                  <div style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>Layer {i + 1} · {p.price}</div>
                </div>
              ))}
            </div>
          </Parallax>
        ))}
      </div>

      <CodeBlock code={`import { Parallax } from 'scroll-timeline-react';

<Parallax speed={${speed}}>
  <ProductCard />
</Parallax>`} />
    </div>
  );
};

/* ─── 3. SaaS: Animated Statistics with Scroll Events ──────────────────── */

const SaaSStatsDemo: React.FC = () => {
  const [countersStarted, setCountersStarted] = useState(false);
  const [analyticsEvents, setAnalyticsEvents] = useState<string[]>([]);
  const { ref, style, progress } = useViewTimeline({ trackProgress: true });

  useScrollEvent(progress, [
    { at: 0.3, onEnter: () => { setCountersStarted(true); addEvent('Counters started'); }, onLeave: () => setCountersStarted(false), once: false },
    { at: 0.6, onEnter: () => addEvent('Section 60% visible — fire analytics'), once: true },
    { at: 0.9, onEnter: () => addEvent('CTA fully visible — prefetch signup page'), once: true },
  ]);

  const addEvent = useCallback((msg: string) => {
    setAnalyticsEvents(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 8));
  }, []);

  const stats = [
    { label: 'Users', target: 12500, suffix: '+', color: '#818cf8' },
    { label: 'Revenue', target: 2400000, suffix: ' PLN', color: '#34d399' },
    { label: 'Uptime', target: 99.97, suffix: '%', color: '#f472b6' },
    { label: 'Response', target: 42, suffix: 'ms', color: '#fbbf24' },
  ];

  return (
    <div ref={ref} style={{ ...style, animationName: 'none' }}>
      <div className="glass-panel" style={{ padding: 16, borderRadius: 12, marginBottom: 20, border: '1px solid #1e293b' }}>
        <div style={{ fontSize: 11, color: '#64748b', textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>
          📡 Live Event Log (useScrollEvent)
        </div>
        {analyticsEvents.length === 0 ? (
          <div style={{ color: '#475569', fontSize: 12 }}>Scroll to trigger events...</div>
        ) : (
          analyticsEvents.map((e, i) => (
            <div key={i} style={{ fontSize: 12, color: '#94a3b8', padding: '2px 0', opacity: 1 - i * 0.1 }}>{e}</div>
          ))
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
        {stats.map((stat, i) => (
          <Reveal key={i} preset="scale-in" inset="5% 15%">
            <div className="glass-panel" style={{ padding: 24, borderRadius: 16, textAlign: 'center', border: `1px solid ${stat.color}22` }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: stat.color, fontVariantNumeric: 'tabular-nums' }}>
                {countersStarted ? stat.target.toLocaleString() : '0'}{stat.suffix}
              </div>
              <div style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>{stat.label}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <CodeBlock code={`const { progress } = useViewTimeline({ trackProgress: true });

useScrollEvent(progress, [
  { at: 0.3, onEnter: () => startCounters() },
  { at: 0.6, onEnter: () => analytics.track('visible'), once: true },
  { at: 0.9, onEnter: () => prefetchNextPage(), once: true },
]);`} />
    </div>
  );
};

/* ─── 4. CSS VARIABLE BRIDGE: Pseudo-elements driven by scroll ─────────── */

const CSSVarDemo: React.FC = () => {
  const [varName, setVarName] = useState('progress');
  const { ref } = useScrollCSSVar({ name: varName });

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12, marginBottom: 24, padding: 16, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
        <Select label="CSS Variable Name" value={varName} options={['progress', 'reveal', 'clip', 'glow']} onChange={setVarName} />
      </div>

      <style>{`
        .css-var-demo {
          position: relative;
          padding: 40px;
          border-radius: 16px;
          background: #0f172a;
          border: 1px solid #1e293b;
          overflow: hidden;
        }
        .css-var-demo::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          width: calc(var(--${varName}, 0) * 100%);
          background: linear-gradient(90deg, #818cf8, #c084fc, #f472b6);
          transition: width 0.05s linear;
        }
        .css-var-demo::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(99,102,241, calc(var(--${varName}, 0) * 0.4)) 0%, transparent 70%);
          transform: scale(calc(1 + var(--${varName}, 0) * 2));
          transition: transform 0.1s linear;
        }
      `}</style>

      <div ref={ref} className="css-var-demo">
        <h3 style={{ margin: '0 0 8px', color: '#f8fafc', fontSize: 20 }}>Pseudo-Elements Driven by Scroll</h3>
        <p style={{ color: '#94a3b8', fontSize: 14, margin: 0, lineHeight: 1.6 }}>
          The gradient bar (<code>::before</code>) and the glowing orb (<code>::after</code>) are controlled
          entirely by the CSS variable <code>--{varName}</code>. No JavaScript animation code — just one hook call.
        </p>
      </div>

      <CodeBlock code={`// React:
const { ref } = useScrollCSSVar({ name: '${varName}' });

// CSS:
.card::before {
  width: calc(var(--${varName}) * 100%);
  background: linear-gradient(90deg, blue, purple);
}
.card::after {
  transform: scale(calc(1 + var(--${varName}) * 2));
}`} />
    </div>
  );
};

/* ─── 5. MODAL / TOAST: DiscreteReveal (display:none without AnimatePresence) ── */

const DiscreteRevealDemo: React.FC = () => {
  const [showCard, setShowCard] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [duration, setDuration] = useState(400);
  const [exitTransform, setExitTransform] = useState('translateY(20px)');
  const [blur, setBlur] = useState(false);

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12, marginBottom: 24, padding: 16, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
        <Slider label="Duration (ms)" value={duration} min={100} max={1000} step={50} onChange={setDuration} />
        <Select label="Exit Transform" value={exitTransform} options={['translateY(20px)', 'translateY(-20px)', 'translateX(40px)', 'scale(0.8)', 'rotate(10deg)']} onChange={setExitTransform} />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#94a3b8' }}>
          <input type="checkbox" checked={blur} onChange={e => setBlur(e.target.checked)} /> Blur on exit
        </label>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <button className="glow-btn" onClick={() => setShowCard(!showCard)} style={{ background: '#1e293b', border: '1px solid #334155', color: '#f8fafc', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
          {showCard ? 'Hide Card' : 'Show Card'}
        </button>
        <button className="glow-btn" onClick={() => { setShowToast(true); setTimeout(() => setShowToast(false), 2000); }} style={{ background: '#1e293b', border: '1px solid #334155', color: '#f8fafc', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
          Show Toast (2s)
        </button>
      </div>

      <DiscreteReveal visible={showCard} duration={duration} exitTransform={exitTransform} blur={blur}>
        <div className="glass-panel" style={{ padding: 24, borderRadius: 16, border: '1px solid rgba(99,102,241,0.15)' }}>
          <h3 style={{ margin: '0 0 8px', color: '#f8fafc' }}>🪄 I use display: none</h3>
          <p style={{ color: '#94a3b8', fontSize: 14, margin: 0, lineHeight: 1.6 }}>
            This element literally sets <code>display: none</code> when hidden.
            No <code>AnimatePresence</code>. No JS timeouts. Pure CSS <code>@starting-style</code>.
          </p>
        </div>
      </DiscreteReveal>

      <DiscreteReveal visible={showToast} duration={300} exitTransform="translateY(-20px)" style={{ position: 'fixed', top: 20, right: 20, zIndex: 9999 }}>
        <div style={{ background: '#10b981', color: '#fff', padding: '12px 20px', borderRadius: 10, fontWeight: 600, fontSize: 14, boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}>
          ✅ Toast notification — auto-dismiss in 2s
        </div>
      </DiscreteReveal>

      <CodeBlock code={`import { DiscreteReveal } from 'scroll-timeline-react';

const [show, setShow] = useState(true);

<DiscreteReveal
  visible={show}
  duration={${duration}}
  exitTransform="${exitTransform}"
  blur={${blur}}
>
  <div className="card">Smooth display:none!</div>
</DiscreteReveal>`} />
    </div>
  );
};

/* ─── MAIN PLAYGROUND COMPONENT ────────────────────────────────────────── */

/* ─── 6. VIDEO SCRUBBING: Apple-style Image Sequence ───────────────────── */

const VideoScrubDemo: React.FC = () => {
  // Generate dummy array for demo (e.g., 30 empty frames, using placeholder image)
  const [frames, setFrames] = useState(30);
  const frameUrls = Array.from({ length: frames }).map(
    (_, i) => `https://picsum.photos/seed/${i + 1}/800/400`
  );

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12, marginBottom: 24, padding: 16, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
        <Slider label="Number of Frames" value={frames} min={10} max={100} step={10} onChange={setFrames} />
      </div>

      <div style={{ height: '200vh', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 100, height: 400, borderRadius: 16, overflow: 'hidden', border: '1px solid #1e293b' }}>
          <ImageSequence frameUrls={frameUrls} inset="10% 90%" />
          <div style={{ position: 'absolute', bottom: 20, left: 20, color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
            <h3 style={{ margin: 0 }}>Scroll down to "scrub"</h3>
            <p style={{ margin: 0, opacity: 0.8, fontSize: 14 }}>Zero React re-renders.</p>
          </div>
        </div>
      </div>

      <CodeBlock code={`import { ImageSequence } from 'scroll-timeline-react';

<ImageSequence 
  frameUrls={['/f1.jpg', '/f2.jpg', ...]} 
/>`} />
    </div>
  );
};

/* ─── 7. HORIZONTAL SCROLL: Sticky horizontal section ──────────────────── */

const HorizontalScrollDemo: React.FC = () => {
  return (
    <div>
      <p style={{ color: '#94a3b8', fontSize: 14, marginBottom: 24 }}>Scroll down to see the horizontal section pin and slide.</p>

      <StickyHorizontalScroll width="200vw" style={{ background: '#0f172a', borderRadius: 16, border: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', height: '100%', alignItems: 'center', padding: '0 10vw', gap: '10vw' }}>
          {[1, 2, 3].map(i => (
            <div key={i} className="glass-panel" style={{ width: '60vw', flexShrink: 0, padding: 40, borderRadius: 24, textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🚀</div>
              <h3 style={{ margin: 0, color: '#f8fafc' }}>Feature Card {i}</h3>
            </div>
          ))}
        </div>
      </StickyHorizontalScroll>

      <CodeBlock code={`import { StickyHorizontalScroll } from 'scroll-timeline-react';

<StickyHorizontalScroll width="300vw">
  <div style={{ display: 'flex' }}>
    <Card /><Card /><Card />
  </div>
</StickyHorizontalScroll>`} />
    </div>
  );
};

/* ─── 8. SMART HEADER: Sticky shadow ───────────────────────────────────── */

const SmartHeaderDemo: React.FC = () => {
  return (
    <div>
      <p style={{ color: '#94a3b8', fontSize: 14, marginBottom: 24 }}>Scroll down to see the header gain a glass effect and shadow in the first 30px of scrolling.</p>

      <div style={{ height: '150vh', position: 'relative', border: '1px solid #1e293b', borderRadius: 12, overflow: 'hidden', background: '#020617' }}>
        {/* We use position: absolute inside this demo container instead of fixed, 
            so we simulate a window scroll inside this box using native animation-range tricks */}
        
        <SmartHeader 
          threshold="30px"
          style={{ position: 'sticky' /* overridden for demo */ }}
          idleStyle={{ background: 'transparent', boxShadow: 'none' }}
          activeStyle={{ background: 'rgba(15, 23, 42, 0.9)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)' }}
        >
          <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', color: '#fff', fontWeight: 600 }}>
            <span>Logo</span>
            <span>Menu</span>
          </div>
        </SmartHeader>

        <div style={{ padding: '80px 20px', color: '#475569' }}>
          Scroll down...<br/><br/><br/><br/><br/><br/><br/><br/><br/>
          More content...
        </div>
      </div>

      <CodeBlock code={`import { SmartHeader } from 'scroll-timeline-react';

<SmartHeader
  threshold="30px"
  idleStyle={{ background: 'transparent', boxShadow: 'none' }}
  activeStyle={{ background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
>
  <Nav />
</SmartHeader>`} />
    </div>
  );
};

const tabs = [
  { id: 'landing', label: '🏠 Landing Page', desc: 'Scroll-reveal feature sections' },
  { id: 'ecommerce', label: '🛍️ E-Commerce', desc: 'Parallax product showcase' },
  { id: 'saas', label: '📊 SaaS Dashboard', desc: 'Animated stats + scroll events' },
  { id: 'cssvar', label: '🎨 CSS Variables', desc: 'Pseudo-elements driven by scroll' },
  { id: 'discrete', label: '🪄 Show/Hide', desc: 'display:none without AnimatePresence' },
  { id: 'scrub', label: '🎬 Video Scrubbing', desc: 'Apple-style sequence on canvas' },
  { id: 'horizontal', label: '↔️ Horizontal Scroll', desc: 'Sticky side-scrolling' },
  { id: 'header', label: '🧊 Smart Header', desc: 'Scroll-triggered navbar shadow' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export const BusinessPlayground: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('landing');

  return (
    <section style={{
      minHeight: '200vh',
      background: 'linear-gradient(to bottom, #020617, #0f172a)',
      padding: '80px 24px',
      position: 'relative',
    }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <Reveal preset="fade-up">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#f8fafc', margin: '0 0 8px', textAlign: 'center' }}>
            Business Playground
          </h2>
          <p style={{ color: '#64748b', fontSize: 16, textAlign: 'center', margin: '0 0 40px', maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>
            Real-world use cases. Pick a scenario, tweak the settings, copy the code.
            Every import is tree-shakeable — use only what you need.
          </p>
        </Reveal>

        {/* Tab Bar */}
        <div style={{
          display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 32,
          padding: 4, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b',
        }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: '1 1 auto',
                padding: '10px 14px',
                borderRadius: 8,
                border: 'none',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 600,
                transition: 'all 0.2s',
                background: activeTab === tab.id ? '#1e293b' : 'transparent',
                color: activeTab === tab.id ? '#f8fafc' : '#64748b',
                boxShadow: activeTab === tab.id ? '0 2px 8px rgba(0,0,0,0.3)' : 'none',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Active Tab Content */}
        <div style={{ minHeight: 400 }}>
          {activeTab === 'landing' && <LandingPageDemo />}
          {activeTab === 'ecommerce' && <EcommerceDemo />}
          {activeTab === 'saas' && <SaaSStatsDemo />}
          {activeTab === 'cssvar' && <CSSVarDemo />}
          {activeTab === 'discrete' && <DiscreteRevealDemo />}
          {activeTab === 'scrub' && <VideoScrubDemo />}
          {activeTab === 'horizontal' && <HorizontalScrollDemo />}
          {activeTab === 'header' && <SmartHeaderDemo />}
        </div>
      </div>
    </section>
  );
};

export default BusinessPlayground;
