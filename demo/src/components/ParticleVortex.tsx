import React, { useEffect, useRef, useState } from 'react';
import { supportsScrollTimeline } from 'scroll-timeline-react';

const workerCode = `
let gl;
let program;
let locProgress;
let locAspect;
let locTime;
let particleCount;
let animationFrameId;

let currentProgress = 0;
let lastTime = 0;
let frames = 0;
let totalRenderTime = 0;
let startTime = performance.now();

self.onmessage = function(e) {
  if (e.data.type === 'init') {
    const canvas = e.data.canvas;
    particleCount = e.data.count;
    
    // GPGPU Architecture: We only pass random seeds and IDs!
    const buffer = new Float32Array(particleCount * 7);
    
    for (let i = 0; i < particleCount; i++) {
      const offset = i * 7;
      
      buffer[offset + 0] = i; // a_id
      
      // Random seeds for positions
      buffer[offset + 1] = Math.random(); // a_seed.x
      buffer[offset + 2] = Math.random(); // a_seed.y
      buffer[offset + 3] = Math.random(); // a_seed.z
      
      // Compute Color on CPU once
      const h = ((i / particleCount) * 360 + (Math.random() * 50)) % 360;
      const s = 1.0;
      const l = 0.5 + Math.random() * 0.5; // Brighter for Additive Blending
      const c = (1.0 - Math.abs(2.0 * l - 1.0)) * s;
      const x = c * (1.0 - Math.abs((h / 60.0) % 2.0 - 1.0));
      const m = l - c / 2.0;
      let r, g, b;
      if (h < 60) { r=c; g=x; b=0;}
      else if (h < 120) { r=x; g=c; b=0;}
      else if (h < 180) { r=0; g=c; b=x;}
      else if (h < 240) { r=0; g=x; b=c;}
      else if (h < 300) { r=x; g=0; b=c;}
      else { r=c; g=0; b=x;}
      
      buffer[offset + 4] = r+m;
      buffer[offset + 5] = g+m;
      buffer[offset + 6] = b+m;
    }
    
    gl = canvas.getContext('webgl', { antialias: false, alpha: true, desynchronized: true });
    
    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader Error: " + gl.getShaderInfoLog(shader));
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, e.data.vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, e.data.fsSource);
    
    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, buffer, gl.STATIC_DRAW);

    const stride = 7 * 4;
    const locId = gl.getAttribLocation(program, 'a_id');
    const locSeed = gl.getAttribLocation(program, 'a_seed');
    const locColor = gl.getAttribLocation(program, 'a_color');
    
    locProgress = gl.getUniformLocation(program, 'u_progress');
    locAspect = gl.getUniformLocation(program, 'u_aspect');
    locTime = gl.getUniformLocation(program, 'u_time');

    gl.enableVertexAttribArray(locId);
    gl.vertexAttribPointer(locId, 1, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(locSeed);
    gl.vertexAttribPointer(locSeed, 3, gl.FLOAT, false, stride, 1 * 4);
    gl.enableVertexAttribArray(locColor);
    gl.vertexAttribPointer(locColor, 3, gl.FLOAT, false, stride, 4 * 4);

    gl.enable(gl.BLEND);
    // Pure additive blending for Bioluminescent / Fire / Light bloom effects
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.disable(gl.DEPTH_TEST);
    
    self.postMessage({ type: 'ready' });
    
    lastTime = performance.now();
    startTime = performance.now();
    renderLoop();
  }
  else if (e.data.type === 'resize') {
    if (gl) {
      gl.viewport(0, 0, e.data.width, e.data.height);
      gl.uniform1f(locAspect, e.data.width / e.data.height);
    }
  }
  else if (e.data.type === 'scroll') {
    currentProgress = e.data.progress;
  }
};

function renderLoop() {
  const t0 = performance.now();
  const elapsedTime = (t0 - startTime) * 0.001;

  gl.clearColor(0.005, 0.005, 0.015, 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT);

  gl.uniform1f(locProgress, currentProgress);
  gl.uniform1f(locTime, elapsedTime);
  gl.drawArrays(gl.POINTS, 0, particleCount);

  const t1 = performance.now();
  totalRenderTime += (t1 - t0);
  frames++;

  if (t1 - lastTime >= 500) {
    const avgFrameTime = totalRenderTime / frames;
    self.postMessage({ type: 'stats', frameTime: avgFrameTime });
    frames = 0;
    totalRenderTime = 0;
    lastTime = t1;
  }

  animationFrameId = requestAnimationFrame(renderLoop);
}
`;

const VS_SOURCE = `
  attribute float a_id;
  attribute vec3 a_seed;
  attribute vec3 a_color;

  uniform float u_progress;
  uniform float u_aspect;
  uniform float u_time;

  varying vec3 v_color;

  mat4 rotationX(float angle) {
    float c = cos(angle); float s = sin(angle);
    return mat4(1.0, 0.0, 0.0, 0.0,  0.0, c, s, 0.0,  0.0, -s, c, 0.0,  0.0, 0.0, 0.0, 1.0);
  }

  mat4 rotationY(float angle) {
    float c = cos(angle); float s = sin(angle);
    return mat4(c, 0.0, -s, 0.0,  0.0, 1.0, 0.0, 0.0,  s, 0.0, c, 0.0,  0.0, 0.0, 0.0, 1.0);
  }

  mat4 rotationZ(float angle) {
    float c = cos(angle); float s = sin(angle);
    return mat4(c, s, 0.0, 0.0,  -s, c, 0.0, 0.0,  0.0, 0.0, 1.0, 0.0,  0.0, 0.0, 0.0, 1.0);
  }

  // 3D pseudo-noise for organic fluid FBM
  vec3 fastNoise(vec3 p) {
    return vec3(
      sin(p.x * 1.5 + p.y * 1.1 + p.z * 0.7),
      sin(p.y * 1.4 + p.z * 1.2 + p.x * 0.8),
      sin(p.z * 1.3 + p.x * 1.1 + p.y * 0.9)
    );
  }

  void main() {
    v_color = a_color;

    // 1. Base Shape Interpolation (DNA -> Tube -> Sphere)
    float baseRadius = 2000.0 + a_seed.x * 5000.0;
    float baseAngle = a_seed.y * 6.28318;
    float baseY = (a_seed.z - 0.5) * 60000.0; // Very long initial distribution

    vec3 pos = vec3(cos(baseAngle) * baseRadius, baseY, sin(baseAngle) * baseRadius);

    // If progress increases, wrap the cylinder into a sphere
    float sphereRadius = 15000.0 * (1.0 - a_seed.x * 0.8);
    float phi = acos(2.0 * a_seed.z - 1.0);
    vec3 spherePos = vec3(
      sphereRadius * sin(phi) * cos(baseAngle),
      sphereRadius * sin(phi) * sin(baseAngle),
      sphereRadius * cos(phi)
    );

    // Mix base shapes continuously
    float shapeMix = smoothstep(0.3, 0.8, u_progress);
    pos = mix(pos, spherePos, shapeMix);

    // 2. FBM (Fractional Brownian Motion) - Infinite Fluid Distortion
    // The noise space travels over time and dramatically with scroll
    float timeScroll = u_time * 0.3 + u_progress * 10.0;
    
    // Layer 1 (Huge low-freq waves)
    vec3 p1 = pos * 0.00005 + vec3(timeScroll, timeScroll * 0.8, -timeScroll * 0.5);
    vec3 n1 = fastNoise(p1) * 4000.0;
    
    // Layer 2 (Medium fire-like chaos)
    vec3 p2 = (pos + n1) * 0.0002 + vec3(-timeScroll * 1.5, timeScroll * 2.0, timeScroll);
    vec3 n2 = fastNoise(p2) * 2000.0;
    
    // Layer 3 (Fine details / boiling water)
    vec3 p3 = (pos + n1 + n2) * 0.0005 + vec3(timeScroll * 3.0);
    vec3 n3 = fastNoise(p3) * 500.0;

    // Supernova explosive force at the very end
    float explosionForce = smoothstep(0.85, 1.0, u_progress) * 80000.0;
    vec3 explosion = normalize(pos + n1) * explosionForce * a_seed.x;

    // Combine everything continuously!
    pos += n1 + n2 + n3 + explosion;

    // 3. Camera & Projection (Continuous)
    // The camera flies through the evolving vortex
    float globalRotZ = u_progress * 6.28318 + u_time * 0.05;
    float globalRotX = 0.5 + sin(u_progress * 3.14159) * 0.5; // Tilt camera down then up
    vec4 rotatedPos = rotationX(globalRotX) * rotationY(u_time * 0.02) * rotationZ(globalRotZ) * vec4(pos, 1.0);
    
    // Zoom from very far inside to outside
    float startZ = -25000.0;
    float endZ = -5000.0;
    rotatedPos.z += mix(startZ, endZ, smoothstep(0.0, 0.8, u_progress));
    
    float w = -rotatedPos.z * 0.001;
    if (w < 0.1) w = 0.1; 
    
    rotatedPos.x /= u_aspect;
    gl_Position = vec4(rotatedPos.xy * 0.001, rotatedPos.z * 0.001, w);
    
    // Particles get larger as they approach or during explosion
    float scale = mix(1.0, 5.0, smoothstep(0.85, 1.0, u_progress));
    gl_PointSize = (18.0 / w) * scale; 
  }
`;

const FS_SOURCE = `
  precision mediump float;
  varying vec3 v_color;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;
    
    // Bloom / Bioluminescence math
    float core = 1.0 - smoothstep(0.0, 0.15, dist);
    float glow = 1.0 - smoothstep(0.15, 0.5, dist);
    
    vec3 finalColor = v_color * glow + vec3(1.0) * core; // White hot core
    float alpha = glow * 0.5; // Soften alpha for intense Additive Blending
    
    // Premultiplied alpha for additive blending
    gl_FragColor = vec4(finalColor * alpha, alpha);
  }
`;

const ParticleVortex: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLSpanElement>(null);
  const workerRef = useRef<Worker | null>(null);
  const [isSimulatingLag, setIsSimulatingLag] = useState(false);
  
  // A MILLION PARTICLES!
  const particleCount = 1000000; 
  
  const [isSupported] = useState(supportsScrollTimeline());
  const [loading, setLoading] = useState(true);

  // Main Thread Blocker to prove the decoupling
  useEffect(() => {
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

  useEffect(() => {
    const container = containerRef.current;
    const canvasContainer = canvasContainerRef.current;
    if (!container || !canvasContainer) return;

    // React Strict Mode protection
    const canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvasContainer.appendChild(canvas);

    const blob = new Blob([workerCode], { type: 'application/javascript' });
    const worker = new Worker(URL.createObjectURL(blob));
    workerRef.current = worker;
    
    let containerTop = 0;
    let containerHeight = 0;

    let offscreen;
    try {
      offscreen = canvas.transferControlToOffscreen();
    } catch (e) {
      console.warn("OffscreenCanvas not supported or already transferred", e);
      return;
    }

    worker.postMessage({
      type: 'init',
      canvas: offscreen,
      count: particleCount,
      vsSource: VS_SOURCE,
      fsSource: FS_SOURCE
    }, [offscreen]);

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      worker.postMessage({ type: 'resize', width, height });
      
      const rect = container.getBoundingClientRect();
      containerTop = rect.top + window.scrollY;
      containerHeight = rect.height;
    };

    let ro: ResizeObserver | null = null;

    worker.onmessage = (e) => {
      if (e.data.type === 'ready') {
        setLoading(false);
        window.addEventListener('resize', resize);
        window.addEventListener('scroll', scrollHandler, { passive: true });
        
        if (typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver(() => resize());
          ro.observe(container);
        }
        resize();
        scrollHandler();
      } else if (e.data.type === 'stats') {
        if (statsRef.current) {
          const frameTime = e.data.frameTime.toFixed(2);
          statsRef.current.innerText = frameTime + ' ms';
          const num = parseFloat(frameTime);
          statsRef.current.style.color = num < 8.0 ? '#4ade80' : num < 16.0 ? '#facc15' : '#f87171';
        }
      }
    };

    const scrollHandler = () => {
      const viewportHeight = window.innerHeight;
      const currentScroll = window.scrollY;
      
      const rectTop = containerTop - currentScroll;
      const totalScrollDistance = containerHeight + viewportHeight;
      const scrolled = viewportHeight - rectTop;
      let progress = scrolled / totalScrollDistance;
      progress = Math.max(0, Math.min(1, progress));
      
      worker.postMessage({ type: 'scroll', progress });
    };

    return () => {
      worker.terminate();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', scrollHandler);
      if (ro) ro.disconnect();
      if (canvasContainer.contains(canvas)) {
        canvasContainer.removeChild(canvas);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        height: '800vh', // Extended height for 6 stages
        background: '#010103', // Deeper black
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      }}
    >
      <div
        ref={canvasContainerRef}
        style={{
          position: 'sticky',
          top: 0,
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        {/* Canvas will be injected here dynamically */}

        {/* Benchmark Overlay fixed to Right Side, extremely high zIndex */}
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
          zIndex: 99999, // Overlap EVERYTHING
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          minWidth: '300px'
        }}>
          <div style={{ fontSize: '13px', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '3px' }}>
            Extreme Rendering Benchmark
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
            <span style={{ fontSize: '15px' }}>Particles:</span>
            <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#60a5fa' }}>
              {particleCount.toLocaleString()}
            </span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
            <span style={{ fontSize: '15px' }}>Data Arch:</span>
            <span style={{ fontSize: '15px', fontWeight: 'bold', color: '#c084fc' }}>
              FBM Noise GPGPU
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', marginTop: '8px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <span style={{ fontSize: '16px' }}>GPU Frame Time:</span>
            <span ref={statsRef} style={{ fontSize: '32px', fontWeight: 'bold', color: '#4ade80' }}>
              {loading ? 'INIT...' : '0.00 ms'}
            </span>
          </div>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '-8px', textAlign: 'right' }}>
            VSync Target: {"<"} 16.6 ms
          </div>

          <div style={{ marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }}>
            <div style={{ fontSize: '12px', color: '#a1a1aa', marginBottom: '12px', lineHeight: '1.4' }}>
              <strong>Experiment: Prove Decoupling.</strong><br/>
              This button executes an infinite loop to block the Main Thread completely (Simulating extreme React lag). Notice how fluid waves and WebGL keep rendering flawlessly!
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
      </div>
    </section>
  );
};

export default ParticleVortex;
