# 🚀 scroll-timeline-react

![npm](https://img.shields.io/npm/v/scroll-timeline-react?color=10b981&style=for-the-badge) ![bundle size](https://img.shields.io/bundlephobia/minzip/scroll-timeline-react?color=a855f7&style=for-the-badge) ![license](https://img.shields.io/npm/l/scroll-timeline-react?color=3b82f6&style=for-the-badge)

<div align="center">
  <p><strong>🔥 Uncompromising and 100% native scroll animations for React (Zero JavaScript Listeners).</strong></p>
  <p>
    <a href="https://dpawlikowski.github.io/scroll-timeline-react/"><strong>👀 View Live Demo</strong></a>
  </p>
</div>
Hello! 👋 Welcome to **scroll-timeline-react**. 

This library allows you to create stunning scroll-driven animations (e.g., Parallax effects, elements revealing, progress bars) in React. But beware – this is not "just another" animation library.

Under the hood, we use the latest **CSS Scroll-Driven Animations** standard, which means one remarkable thing: **Your animations run with zero processor usage (0% CPU) on the JavaScript main thread!**

---

## 🤷‍♂️ Why should you try it? (In human terms)

You know that feeling when you add a cool scroll animation, and the page suddenly starts to "crunch" and drop frames when scrolling? This happens because the standard approach (listening to `window.addEventListener('scroll')`) forces the browser to do heavy lifting with every millimeter of scroll. Your code fights for resources with the rest of your React app.

`scroll-timeline-react` **bypasses this problem completely**. We offload all the heavy lifting to the graphics card (GPU) and the browser's *Compositor Thread*. Even if your main thread freezes completely due to heavy calculations, the animations will continue to flow at a perfect 60 (or 144!) frames per second.

What about older browsers (like Safari)? Don't worry. We built a fully automatic, highly optimized *Fallback* system (with a global `ScrollEngine`) that transparently takes the wheel, guaranteeing every user sees your animation seamlessly.

---

## 📦 Installation

Just add the package to your project. The library weighs only **~3kb** (gzipped) and has no heavy dependencies!

```bash
npm install scroll-timeline-react
```

---

## 🎨 Usage Examples (From Zero to Hero)

We designed the API to be extremely developer-friendly (DX). You don't even need to configure most things!

### 1. Instant Parallax Effect (Do it in 10 seconds)
Want the background to move slower than the rest of the page? Use the ready-made `<Parallax>` component.

```tsx
import { Parallax } from 'scroll-timeline-react';

export default function HeroSection() {
  return (
    <div style={{ height: '100vh', overflow: 'hidden', position: 'relative' }}>
      
      {/* Background moves half as fast (speed: 0.5) */}
      <Parallax speed={0.5} style={{ position: 'absolute', width: '100%' }}>
        <img src="https://example.com/space.jpg" alt="Space" />
      </Parallax>
      
      {/* Text moves 50% FASTER than scroll (speed: 1.5) */}
      <Parallax speed={1.5} style={{ position: 'relative', zIndex: 10 }}>
        <h1>Welcome to the future!</h1>
      </Parallax>

    </div>
  );
}
```

### 2. Smooth Element Reveal (`<Reveal>` Component)
Don't want to write your own keyframes? We prepared presets! The component animates automatically when it enters the viewport.

```tsx
import { Reveal } from 'scroll-timeline-react';

export default function Features() {
  return (
    <section style={{ padding: '100px 0' }}>
      
      {/* Element smoothly slides up from the bottom and gains opacity */}
      <Reveal preset="fade-up" inset="10% 30%">
        <div className="card">Our super feature #1</div>
      </Reveal>

      {/* Element "swells" from the center of the screen */}
      <Reveal preset="scale-in">
        <div className="card">Our super feature #2</div>
      </Reveal>

    </section>
  );
}
```
- **Built-in presets:** `'fade-up' | 'scale-in' | 'blur-reveal' | 'slide-right' | 'slide-left' | 'zoom-out' | 'rotate-in' | 'flip-x' | 'flip-y' | 'bounce' | 'swing' | 'pulse'`
- **Easing:** By default, all effects are linear relative to your scroll. You can change this with the `easing="cubic-bezier(0.25, 1, 0.5, 1)"` prop to add dynamics!

### 3. Custom Effects (Tool for Creators)
You have two options for configuring your own animations.
**A) Inline Keyframes** (fast, perfect for a single element):
```tsx
<Reveal keyframes="from { rotate: 0deg } to { rotate: 360deg }">Any element!</Reveal>
```

**B) Global Presets (Best DX and Performance!)**
You can register a **custom preset** during app initialization (e.g., in `index.tsx`) and then use it anywhere! The library uses hashing (DJB2) to ensure styles in the DOM are not cloned.
```tsx
import { defineScrollPreset, Reveal } from 'scroll-timeline-react';

// Define once globally:
defineScrollPreset('my-wobble', `
  0% { transform: translateX(0%); }
  15% { transform: translateX(-25%) rotate(-5deg); }
  30% { transform: translateX(20%) rotate(3deg); }
  100% { transform: translateX(0%); }
`);

// Use anywhere with perfect Tree-Shaking!
export function App() {
  return <Reveal preset="my-wobble">What a great DX!</Reveal>
}
```

*The `inset="10% 30%"` parameter means the animation starts when the element crosses 10% of the bottom of the screen, and ends when it reaches 30%.*

---

### 4. Zero-Repaint Progress Bar (`<ScrollProgressBar>`) [NEW]
A beautiful, top-of-page reading progress bar. Architecturally designed by UX/UI Masters: it uses `transform: scaleX(0)` instead of `width` to completely avoid layout thrashing and main-thread repaints!

```tsx
import { ScrollProgressBar } from 'scroll-timeline-react';

export function BlogArticle() {
  return (
    <>
      <ScrollProgressBar color="#f43f5e" height="5px" />
      <article>Your super long content here...</article>
    </>
  )
}
```

---

### 5. Mouse Interaction (`<MouseParallax>`) [NEW]
While the library is designed for scroll, we threw in a phenomenal, 100% React-optimized mouse tracker with inertia physics (LERP). It bypasses the entire React re-render cycle by writing directly to the DOM tree using `requestAnimationFrame`.

```tsx
import { MouseParallax } from 'scroll-timeline-react';

export function MouseHero() {
  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {/* Very slow reacting, deep background */}
      <MouseParallax strength={50} lerp={0.02} style={{ position: 'absolute' }}>
        <img src="galaxy.png" />
      </MouseParallax>
      
      {/* Faster reacting, popping out element */}
      <MouseParallax strength={100} lerp={0.1} reverse={true}>
        <h1>Move your mouse!</h1>
      </MouseParallax>

    </div>
  )
}
```
- `strength`: How much the element should "flee" behind the mouse (in pixels).
- `lerp`: Interpolation factor (0.01 to 1.0). A low value means high inertia ("weight"). A value of 1 means instant adherence to the cursor.
- `reverse`: Inverts the motion vector (great for building 3D spaces).

---

### 6. Visual Debugging (DX Masterpiece) [NEW]
Ever struggled to understand where exactly your `inset="10% 20%"` triggers the animation? We built a visual marker system inspired by GSAP.

Just add the `debug` prop to any `<Reveal>` or `<Parallax>` component:
```tsx
<Reveal preset="zoom-out" inset="15% 25%" debug>
  <h1>Watch the neon lines!</h1>
</Reveal>
```
The library will draw fixed neon guidelines on your screen showing exactly where your animation START and END zones are located physically in the viewport!

---

## 🏗️ Architecture: How "Zero-JS" Works

Unlike typical animation libraries that attach `requestAnimationFrame` or `scroll` listeners to continuously update inline styles, **Scroll Timeline React** acts merely as a compiler. It reads your configuration once and injects native CSS Keyframes.

```mermaid
sequenceDiagram
    participant React as React Component
    participant Hook as useScrollTimeline
    participant Injector as StyleInjector (Singleton)
    participant CSS as Document <style>
    participant Compositor as GPU Compositor Thread

    React->>Hook: Render with { source, axis }
    Hook->>Injector: Request Animation Hash
    Injector->>Injector: Generate Deterministic DJB2 Hash
    Injector->>CSS: Inject @keyframes & .scroll-class
    Hook-->>React: Return { className, style }
    React->>DOM: Attach ref & class
    
    Note over Compositor, DOM: User Scrolls the Page
    DOM->>Compositor: Scroll Event
    Compositor->>Compositor: Animate Transform (Zero Main-Thread overhead!)
```

---

## ⚡ Performance & Tree-Shaking (KB Optimization)

This library was built with strict **Clean Architecture** principles to ensure the absolute smallest bundle size for your users:

- **100% Tree-Shakeable:** Every module, singleton (`ScrollEngine`), and utility is marked with `/* @__PURE__ */`. If you only import `<ScrollProgressBar>`, your bundler (Webpack/Vite/Turbopack) will automatically drop the physics engine, unused React hooks, and all 15 built-in presets from your final JS bundle.
- **Zero-JS Overhead:** The library creates CSS `@keyframes` on the fly using deterministic DJB2 hashing. It injects them exactly once. No `<style>` tag duplication, no React state re-renders. 
- **Terser-Optimized:** Our distributed package is pre-configured for aggressive Terser minification, meaning all debug comments and console logs are stripped to save every single byte.

---

## 📖 API Reference

### 1. `useScrollTimeline(options)`
**Options:**
- `source`: Element reference. Defaults to the `document.documentElement` if omitted.
- `axis`: `'block'` (y-axis) | `'inline'` (x-axis). Defaults to `'block'`.

**Returns:** `{ containerRef, targetRef, containerStyle, targetStyle, progress }`

### 2. `useViewTimeline(options)`
**Options:**
- `axis`: `'block'` | `'inline'`
- `inset`: Viewport inset (e.g., `'10% 20%'`, `'auto'`).

**Returns:** `{ ref, style, subjectStyle, targetStyle, progress }`

### 3. `useAnimationProgress(ref, options)`
A utility hook to tap into the active progress of a running CSS Animation. Returns a number from 0.0 to 1.0. Note: This requires JavaScript to poll the animation state, so use it sparingly (e.g., for numeric counters).

### 4. `<ScrollParticles>` (GPGPU Masterpiece)

Want to render 1,000,000 particles off the main thread, driven entirely by scroll? Meet `<ScrollParticles>`, a masterpiece component providing fluid FBM noise, sparks, and elemental shading straight out of the box with zero boilerplate.

```tsx
import { ScrollParticles } from 'scroll-timeline-react';

function HeroSection() {
  return (
    <ScrollParticles 
      count={500000}       // Half a million particles!
      theme="elemental"    // Morph from Water -> Fire -> Plasma based on scroll progress
      particleSize={1.5}
      speed={1.0}
      showFPS={true}       // Display an FPS counter (runs at 60-144 FPS independent of React)
      style={{ height: '500vh' }}
    >
      <div style={{ position: 'absolute', top: '100vh' }}>
        <h1>Scroll to ignite the flames!</h1>
      </div>
    </ScrollParticles>
  );
}
```

---

## 🏎️ Animation Tempos and Smooth Scrolling (Inertia)

Many people ask: *How do I make my `<Parallax>` have a "lag" / inertia, like in Framer Motion?*

Native CSS Scroll-Driven Animations **are hard-locked to the scroll**. This means they do not "float" on their own after you stop scrolling – this is why they are so devilishly performant. To get the "floating" and inertia effect, simply apply easing to **the browser scroll itself**, and our components will naturally follow it!

You have 2 options to achieve "Tempo/Inertia":
1. **Native option (CSS only):**
   ```css
   html {
     scroll-behavior: smooth;
   }
   ```
2. **Professional Option (Lenis):**
   Use a phenomenal Smooth Scroll library (e.g., **Lenis**). Install it, and `scroll-timeline-react` will automatically fuse its animations with the virtual scroll, granting incredible, smooth inertia to the entire page!

---

## 💼 Real-World Business Cases (New in v2.0)

We understand that you don't just want a library for flashy effects. You need a powerhouse to build real applications. We added advanced tools specifically for production use cases.

### 1. `display: none` Modals without AnimatePresence (`<DiscreteReveal>`)
The biggest pain point in React animation is unmounting components gracefully. `<DiscreteReveal>` uses the bleeding-edge CSS `@starting-style` and `transition-behavior: allow-discrete` to smoothly animate elements into and out of the DOM—without a single JS timeout hack.

```tsx
import { DiscreteReveal } from 'scroll-timeline-react';

// When 'visible' becomes false, it animates out and automatically sets display: none!
<DiscreteReveal visible={showModal} duration={400} exitTransform="translateY(20px)" blur={true}>
  <div className="modal">No AnimatePresence needed!</div>
</DiscreteReveal>
```

### 2. Analytics & Lazy Loading (`useScrollEvent`)
Need to fire an analytics event exactly when a user scrolls to the pricing section? Or maybe trigger a lazy data fetch? Use our specialized threshold hook:

```tsx
import { useViewTimeline, useScrollEvent } from 'scroll-timeline-react';

const { progress } = useViewTimeline({ trackProgress: true });

useScrollEvent(progress, [
  { at: 0.5, onEnter: () => analytics.track('saw_pricing'), once: true },
  { at: 0.9, onEnter: () => prefetchCheckout() },
]);
```

### 3. Pure CSS Power (`useScrollCSSVar`)
Want to animate pseudo-elements (`::before`/`::after`), gradients, or clip-paths based on scroll? You can't do that with inline React styles. Our bridge hook sets a CSS custom property natively:

```tsx
import { useScrollCSSVar } from 'scroll-timeline-react';

// Sets '--reveal: <0..1>' natively on the element
const { ref } = useScrollCSSVar({ name: 'reveal' });

/* In your CSS:
.card::after {
  content: '';
  width: calc(var(--reveal) * 100%);
  background: linear-gradient(90deg, blue, purple);
}
*/
```

---

## ⚙️ Technical Architecture Analysis (For Engineers)

We applied the highest software engineering standards:

1. **No Layout Thrashing:** To generate dynamic keyframes without screen flickering, we use `useInsertionEffect` introduced in React 18+. Styles are injected right before the DOM tree updates. We also enforce `transform` properties everywhere.
2. **Central `ScrollEngine` (Singleton Ticker):** If an older browser triggers *Fallback Mode*, you still won't experience lags. Even if you invoke the hook 1000 times, the library will create **only one, global, passive scroll event listener** under the hood. It's an architectural marvel modeled after engines like GSAP.
3. **Clean Memory Footprint (No DOM Bloat):** Thanks to the built-in DJB2 Hashing and `StyleInjector`, CSS keyframes for components are injected into the document only once. No more `<style>` duplication and memory leaks!
4. **Conscious Lack of Spring Physics (`useSpring`):** The most popular libraries promote adding physics to scroll. We **consciously do not do this**. Why? Spring calculations force frame-by-frame rendering on the JS side. Our philosophy is *Zero-JS / 100% Native CSS*, making our library lighter and the animations indestructibly smooth, even on weak mobile phones.

## 📜 License
MIT License © 2026 Dominik Pawlikowski. Happy coding!
