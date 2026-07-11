import React, { HTMLAttributes, useEffect, useRef, useState } from 'react';

export interface ScrollParticlesProps extends HTMLAttributes<HTMLDivElement> {
  /** Liczba cząsteczek. Większa liczba wygląda lepiej, ale wymaga mocniejszego GPU. Domyślnie: 500,000 */
  count?: number;
  /** Skrótowy motyw kolorystyczny: 'water', 'fire', 'plasma' lub 'elemental' (zmieniający się ze scrollem). Domyślnie 'elemental' */
  theme?: 'water' | 'fire' | 'plasma' | 'elemental';
  /** Opcjonalny mnożnik rozmiaru cząsteczki. Domyślnie 1.0 */
  particleSize?: number;
  /** Szybkość zmiany szumu (FBM) w czasie. Domyślnie 1.0 */
  speed?: number;
  /** Jeśli true, rysuje overlay z licznikiem FPS po prawej górnej stronie komponentu. Domyślnie false */
  showFPS?: boolean;
}

const generateWorkerCode = (speed: number) => `
let gl;
let program;
let locProgress;
let locAspect;
let locTime;
let particleCount;
let animationFrameId;

let currentProgress = 0;
let lastFPSReportTime = performance.now();
let frames = 0;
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
      
      // Compute Base Color on CPU once (used for blending in Shader)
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
    gl.blendFunc(gl.ONE, gl.ONE); // Additive blending for sparks & fire
    gl.disable(gl.DEPTH_TEST);
    
    self.postMessage({ type: 'ready' });
    
    lastFPSReportTime = performance.now();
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
  const elapsedTime = (t0 - startTime) * 0.001 * ${speed.toFixed(5)};

  gl.clearColor(0.005, 0.005, 0.015, 1.0); // Extremely deep dark blue space
  gl.clear(gl.COLOR_BUFFER_BIT);

  gl.uniform1f(locProgress, currentProgress);
  gl.uniform1f(locTime, elapsedTime);
  gl.drawArrays(gl.POINTS, 0, particleCount);

  frames++;
  const t1 = performance.now();

  if (t1 - lastFPSReportTime >= 1000) {
    const fps = (frames * 1000) / (t1 - lastFPSReportTime);
    self.postMessage({ type: 'stats', fps });
    frames = 0;
    lastFPSReportTime = t1;
  }

  animationFrameId = requestAnimationFrame(renderLoop);
}
`;

const getVSSource = (theme: string, particleSize: number) => `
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
    vec3 waterColor = vec3(0.0, 0.4, 1.0) + (a_seed.y * 0.2);
    vec3 fireColor = vec3(1.0, 0.2 + a_seed.x * 0.4, 0.0);
    vec3 plasmaColor = vec3(0.8, 0.0, 1.0) + a_seed.z * vec3(0.2, 0.5, 0.0);
    
    vec3 elementColor;
    
    ${theme === 'water' ? 'elementColor = waterColor;' : ''}
    ${theme === 'fire' ? 'elementColor = fireColor;' : ''}
    ${theme === 'plasma' ? 'elementColor = plasmaColor;' : ''}
    ${theme === 'elemental' ? `
      if (u_progress < 0.33) {
        elementColor = mix(waterColor, fireColor, smoothstep(0.15, 0.33, u_progress));
      } else if (u_progress < 0.66) {
        elementColor = mix(fireColor, plasmaColor, smoothstep(0.5, 0.66, u_progress));
      } else {
        elementColor = plasmaColor;
      }
    ` : ''}

    // Iskry (Sparks) - Random very bright particles
    if (a_seed.y > 0.98) {
       elementColor = vec3(1.0, 1.0, 1.0); // White hot sparks
    }

    v_color = mix(a_color, elementColor, 0.85);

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

    float shapeMix = smoothstep(0.3, 0.8, u_progress);
    pos = mix(pos, spherePos, shapeMix);

    // 2. FBM (Fractional Brownian Motion) - Infinite Fluid Distortion
    float timeScroll = u_time * 0.3 + u_progress * 15.0; // Faster scroll distortion
    
    vec3 p1 = pos * 0.00005 + vec3(timeScroll, timeScroll * 0.8, -timeScroll * 0.5);
    vec3 n1 = fastNoise(p1) * 4000.0;
    
    vec3 p2 = (pos + n1) * 0.0002 + vec3(-timeScroll * 1.5, timeScroll * 2.0, timeScroll);
    vec3 n2 = fastNoise(p2) * 2000.0;
    
    vec3 p3 = (pos + n1 + n2) * 0.0005 + vec3(timeScroll * 3.0);
    vec3 n3 = fastNoise(p3) * 500.0;

    // Sparks jump erratically
    if (a_seed.y > 0.98) {
       n3 += fastNoise(p3 * 10.0 + vec3(u_time * 5.0)) * 2000.0;
    }

    // Combine everything continuously
    vec3 plasmaOrbit = normalize(pos) * 10000.0 * (1.0 + sin(u_time * 2.0 + a_seed.x * 10.0) * 0.1);
    pos = mix(pos + n1 + n2 + n3, plasmaOrbit + n3 * 0.5, smoothstep(0.7, 1.0, u_progress));

    // 3. Camera & Projection (Continuous)
    float globalRotZ = u_progress * 6.28318 + u_time * 0.05;
    float globalRotX = 0.5 + sin(u_progress * 3.14159) * 0.5;
    vec4 rotatedPos = rotationX(globalRotX) * rotationY(u_time * 0.02) * rotationZ(globalRotZ) * vec4(pos, 1.0);
    
    float startZ = -25000.0;
    float endZ = -5000.0;
    rotatedPos.z += mix(startZ, endZ, smoothstep(0.0, 0.8, u_progress));
    
    float w = -rotatedPos.z * 0.001;
    if (w < 0.1) w = 0.1; 
    
    rotatedPos.x /= u_aspect;
    gl_Position = vec4(rotatedPos.xy * 0.001, rotatedPos.z * 0.001, w);
    
    // Scale sparks differently
    float finalSize = ${particleSize.toFixed(5)};
    if (a_seed.y > 0.98) finalSize *= 3.0; // Sparks are bigger and glow more
    
    float scale = mix(1.0, 5.0, smoothstep(0.85, 1.0, u_progress));
    gl_PointSize = ((18.0 * finalSize) / w) * scale; 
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
    
    gl_FragColor = vec4(finalColor * alpha, alpha);
  }
`;

/**
 * ScrollParticles component
 * 
 * Master-tier DX component that renders up to a million WebGL particles
 * in a WebWorker off the main thread, fully driven by scroll progress.
 * Super fast, highly customizable.
 */
export const ScrollParticles = React.forwardRef<HTMLDivElement, ScrollParticlesProps>(({
  count = 500000,
  theme = 'elemental',
  particleSize = 1.0,
  speed = 1.0,
  showFPS = false,
  style,
  ...props
}, forwardedRef) => {
  const localRef = useRef<HTMLDivElement>(null) as React.MutableRefObject<HTMLDivElement | null>;
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  
  const [fps, setFps] = useState<number | null>(null);

  // Set ref internally and externally
  const setRefs = (node: HTMLDivElement | null) => {
    localRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const container = localRef.current;
    const canvasContainer = canvasContainerRef.current;
    if (!container || !canvasContainer) return;
    
    // Prevent multi-injection in React StrictMode
    if (canvasContainer.children.length > 0) return;

    const canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvasContainer.appendChild(canvas);

    const blob = new Blob([generateWorkerCode(speed)], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);
    // The worker loads its script at construction and keeps its own copy, so the
    // blob URL can be released immediately — otherwise each mount leaks one entry.
    URL.revokeObjectURL(workerUrl);

    let containerTop = 0;
    let containerHeight = 0;

    let offscreen;
    try {
      offscreen = (canvas as any).transferControlToOffscreen();
    } catch (e) {
      console.warn("OffscreenCanvas not supported or already transferred", e);
      return;
    }

    worker.postMessage({
      type: 'init',
      canvas: offscreen,
      count,
      vsSource: getVSSource(theme, particleSize),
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
        window.addEventListener('resize', resize, { passive: true });
        window.addEventListener('scroll', scrollHandler, { passive: true });
        
        if (typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver(() => resize());
          ro.observe(container);
        }
        resize();
        scrollHandler();
      } else if (e.data.type === 'stats') {
        setFps(parseFloat(e.data.fps.toFixed(0)));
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
  }, [count, theme, particleSize, speed]);

  return (
    <div 
      ref={setRefs} 
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        ...style
      }} 
      {...props}
    >
      <div
        ref={canvasContainerRef}
        style={{
          position: 'sticky',
          top: 0,
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
          zIndex: 0,
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {props.children}
      </div>
      
      {showFPS && fps !== null && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: 'rgba(0,0,0,0.8)',
          color: fps >= 55 ? '#4ade80' : fps >= 30 ? '#facc15' : '#f87171',
          padding: '8px 16px',
          borderRadius: '8px',
          fontFamily: 'monospace',
          fontWeight: 'bold',
          fontSize: '18px',
          zIndex: 9999,
          pointerEvents: 'none',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
        }}>
          {fps} FPS
        </div>
      )}
    </div>
  );
});
