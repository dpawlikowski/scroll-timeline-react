# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\demo.spec.ts >> ParticleVortex — GPGPU WebGL performance benchmark >> Block Main Thread button toggles state
- Location: tests\e2e\demo.spec.ts:353:7

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('button').filter({ hasText: /BLOCK MAIN THREAD/i }).first()
Expected pattern: /MAIN THREAD BLOCKED/i
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('button').filter({ hasText: /BLOCK MAIN THREAD/i }).first()

```

```yaml
- text: "Postęp: 68% MAIN THREAD 15 FPS Panel Sterowania API Tryb pracy: Natywny"
- button "Symuluj Brak Wsparcia (Force Fallback)"
- text: Przeglądarka wspiera Scroll-Driven Animations. Animacje są przetwarzane w całości w wątku kompozytora karty graficznej. Baseline 2026 Ready
- heading "Animacje Skrolowania Bez Spadków FPS" [level=1]
- paragraph:
  - text: Biblioteka
  - strong: scroll-timeline-react
  - text: pozwala tworzyć parallax i efekty ujawniania na wątku kompozytora. Zero nasłuchiwania w JS, 100% płynności.
- link "Zobacz karty reveal ↓":
  - /url: "#reveal-section"
- img
- text: FUNKCJA 01
- heading "Błyskawiczne API" [level=4]
- paragraph: Direct integration z natywnym wątkiem graficznym bez odwołań do main-thread.
- text: FUNKCJA 02
- heading "Brak Wycieków" [level=4]
- paragraph: Automatyczne sprzątanie instancji ResizeObserver i IntersectionObserver przy unmount.
- text: FUNKCJA 03
- heading "Zero Jank" [level=4]
- paragraph: Obrazy i animacje nie przycinają się nawet podczas ciężkich operacji obliczeniowych.
- text: "Efekt Przejścia Apple Zoom SKALA OBIEKTU: x35"
- heading "Przewijanie Horyzontalne" [level=2]
- text: "POSTĘP SEKCJI: 10% 01 / SYSTEM"
- heading "Zaprojektowany dla UX" [level=3]
- paragraph: Wizualne efekty przyciągają uwagę użytkownika i zwiększają zaangażowanie bez spowalniania animacji.
- text: 01 02 / ARCHITEKTURA
- heading "Compositor Thread" [level=3]
- paragraph: Dzięki natywnemu API, klatki są renderowane bezpośrednio na karcie graficznej. Płynność nawet przy 120Hz.
- text: 02 03 / RESPONSYWNOŚĆ
- heading "Zoptymalizowany pod Mobile" [level=3]
- paragraph: Automatyczne dopasowanie do dotykowego skrolowania w telefonach. Zero jiggling i przeskakiwania obrazu.
- text: "03"
- img
- text: "ANG: 0° VAL: 0 INTERAKTYWNA KONTROLA GESTÓW"
- 'heading "Skaner Holo: Drag & Scroll" [level=3]'
- paragraph: Ten hologram jest kontrolowany **zarówno przez przewijanie strony, jak i bezpośrednie przeciąganie suwaka**. Przeciągnij poniższy pasek myszką lub przewiń stronę, aby kontrolować parametry obrotu.
- text: "PRZECIĄGNIJ SUWAK: BEZCZYNNOŚĆ CORE INDIGO FAST PINK LIGHT CYAN SMOOTH Wielokierunkowa Paralaksa Orbitalna 3D KĄT ROTACJI: 360°"
- img
- heading "Bezpieczeństwo i Niezawodność" [level=3]
- paragraph: Nasza biblioteka nie modyfikuje domyślnych zachowań przewijania przeglądarki (no scrolljacking). Użytkownik zachowuje pełną kontrolę nad pętlą scrolla, co gwarantuje optymalną dostępność (accessibility) oraz naturalny UX.
- text: "ODBLOKOWANO PRZEZ SCROLL: 100% PANEL LEWY"
- heading "Rozsuwanie..." [level=4]
- text: PANEL PRAWY
- heading "...Kurtyny 3D" [level=4]
- img
- text: ORGANICZNA PŁYNNOŚĆ KSZTAŁTÓW
- heading "Płynne Przejścia Morphing SVG Blob" [level=2]
- paragraph: Poniższy rozmyty kształt w tle zmienia swoje współrzędne wektorowe SVG w zależności od pozycji scrolla. Pozwala to na tworzenie organicznych, "płynnych" tła (liquid background effects) o najwyższej wydajności.
- text: "PRZEKSZTAŁCENIE WEKTORA (WEB WORKER): 100% IDLE DOKŁADNY REVEAL TYPOGRAFICZNY"
- heading "NATYWNE SCROLL-DRIVEN ANIMATIONS PRZENOSZĄ OBLICZENIA Z WĄTKU GŁÓWNEGO JS BEZPOŚREDNIO NA KARTĘ GRAFICZNĄ. TWOJA STRONA DZIAŁA W 120 FPS NAWET PODCZAS RENDEROWANIA DUŻYCH EFEKTÓW WIZUALNYCH." [level=2]
- text: "STAN WIDOCZNOŚCI TEKSTU: 0%"
- img
- text: 100% PERFORMANCE
- heading "Napełnianie Wskaźników" [level=4]
- paragraph: Kołowy wykres dasharray płynnie reaguje na każdą klatkę scrolla.
- text: MONITORING WĄTKU GPU
- heading "Wizualizacja Płynności Wykresów" [level=3]
- img
- paragraph: Wykresy wektorowe SVG są idealnym sposobem na prezentowanie historii skrolowania w interaktywnych landing page. Zapewnia to dynamiczne opowiadanie historii oparte o czyste współrzędne matematyczne.
- heading "Efekty Ujawniania (Reveal-on-Scroll)" [level=2]
- paragraph:
  - text: Poniższe karty wjeżdżają i skalują się na bazie natywnego
  - code: ViewTimeline
  - text: . Przewiń stronę w dół i w górę, aby zobaczyć ich zachowanie.
- text: "01"
- heading "Compositor Thread Execution" [level=3]
- paragraph: Animacja działa w całości w wątku kompozytora karty graficznej. Brak obciążeń procesora dla głównego wątku JS.
- text: "STAN ANIMACJI: 100% 02"
- heading "Inteligentny Fallback" [level=3]
- paragraph: Firefox i starsze przeglądarki automatycznie przełączają się w tryb płynnych zmiennych CSS bez zapychania interfejsu.
- text: "STAN ANIMACJI: 100% 03"
- heading "Lekka Architektura" [level=3]
- paragraph: Zbudowany z myślą o zerowej ilości zależności zewnętrznych. Twoja aplikacja pozostaje lekka, szybka i nowoczesna.
- text: "STAN ANIMACJI: 100% 04"
- heading "React 18 & 19 Ready" [level=3]
- paragraph: Pełna zgodność z najnowszymi standardami React, włączając bezpieczne renderowanie po stronie serwera (SSR) i hydrację.
- text: "STAN ANIMACJI: 100% 05"
- heading "Zero Layout Jank" [level=3]
- paragraph: Zintegrowany z interfejsami ResizeObserver i IntersectionObserver dla automatycznej adaptacji do zmian rozmiaru.
- text: "STAN ANIMACJI: 100% 06"
- heading "Deklaratywne Style" [level=3]
- paragraph: "Zwraca gotowe obiekty stylów CSS bezpośrednio kompatybilne z atrybutem style={} w React. Czysto i czytelnie."
- text: "STAN ANIMACJI: 100% INTERAKTYWNA ROZRYWKA"
- 'heading "Retro Arcade: Space Dodger" [level=2]'
- paragraph: Najedź myszką na obszar gry, aby sterować statkiem. Unikaj spadających meteorów!
- heading "PRZYGOTUJ SIĘ" [level=3]
- button "START GAME"
- text: "HIGH SCORE: 0 Extreme Rendering Benchmark Particles: 1,000,000 Data Arch: FBM Noise GPGPU GPU Frame Time: 0.07 ms VSync Target: < 16.6 ms"
- strong: "Experiment: Prove Decoupling."
- text: This button executes an infinite loop to block the Main Thread completely (Simulating extreme React lag). Notice how fluid waves and WebGL keep rendering flawlessly!
- button "🛑 MAIN THREAD BLOCKED!"
- heading "Dlaczego scroll-timeline-react?" [level=2]
- paragraph: Dotychczasowe rozwiązania scroll-animacji opierały się na ciągłym odpytywaniu pozycji przewijania w wątku głównym JS. Z Baseline 2026 i tą biblioteką, przenosisz te obliczenia bezpośrednio do silnika renderowania przeglądarki. W rezultacie animacje pozostają idealnie płynne, nawet pod obciążeniem pamięci urządzenia.
- text: DZIĘKUJEMY ZA ZAPOZNANIE SIĘ Z PROJEKTEM
- heading "Oficjalne Wyniki Benchmarków (2026)" [level=3]
- table:
  - rowgroup:
    - row "Metryka Wydajności GSAP / Framer Motion scroll-timeline-react":
      - columnheader "Metryka Wydajności"
      - columnheader "GSAP / Framer Motion"
      - columnheader "scroll-timeline-react"
  - rowgroup:
    - row "CPU Main Thread (Scroll) 15% - 40% (Spikes) 0% (GPU Compositor)":
      - cell "CPU Main Thread (Scroll)"
      - cell "15% - 40% (Spikes)"
      - cell "0% (GPU Compositor)"
    - row "Stres Test (2000 Cząsteczek 3D) ~12 FPS (Zacina UI) 120 FPS (Locked)":
      - cell "Stres Test (2000 Cząsteczek 3D)"
      - cell "~12 FPS (Zacina UI)"
      - cell "120 FPS (Locked)"
    - row "Faza Obliczeń Matematycznych Synchronicznie (JS) Web Worker Float32Array":
      - cell "Faza Obliczeń Matematycznych"
      - cell "Synchronicznie (JS)"
      - cell "Web Worker Float32Array"
    - row "Waga Pakietu (Gzipped) ~40kb - 80kb ~3.2kb":
      - cell "Waga Pakietu (Gzipped)"
      - cell "~40kb - 80kb"
      - cell "~3.2kb"
- contentinfo:
  - paragraph: scroll-timeline-react — Wybitny UX/UI & Frontend Engineering. MIT License 2026.
```

# Test source

```ts
  260 |     const yAfter = await upPanel.evaluate((el) => {
  261 |       const mat = new DOMMatrix(getComputedStyle(el).transform);
  262 |       return mat.f;
  263 |     });
  264 | 
  265 |     // The panel should have moved vertically
  266 |     expect(yBefore).not.toBeCloseTo(yAfter, 0);
  267 |   });
  268 | });
  269 | 
  270 | // ─── Suite: DashboardStats (SVG drawing animation) ────────────────────────────
  271 | 
  272 | test.describe('DashboardStats — SVG draw animation', () => {
  273 |   test.beforeEach(async ({ page }) => {
  274 |     await page.goto('/');
  275 |     await page.waitForSelector('h1', { timeout: 10000 });
  276 |   });
  277 | 
  278 |   test('chart path has stroke-dashoffset applied', async ({ page }) => {
  279 |     const path = page.locator('.anim-draw-chart').first();
  280 |     await path.scrollIntoViewIfNeeded();
  281 | 
  282 |     const dashoffset = await path.evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset));
  283 |     // At start of view, offset should be non-zero (not fully drawn)
  284 |     expect(dashoffset).toBeGreaterThanOrEqual(0);
  285 |     expect(dashoffset).toBeLessThanOrEqual(600);
  286 |   });
  287 | });
  288 | 
  289 | // ─── Suite: Space Dodger Minigame ─────────────────────────────────────────────
  290 | 
  291 | test.describe('SpaceGame — interactive arcade', () => {
  292 |   test.beforeEach(async ({ page }) => {
  293 |     await page.goto('/');
  294 |     await page.waitForSelector('h1', { timeout: 10000 });
  295 |     // Scroll to the game section at bottom
  296 |     await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  297 |     await page.waitForTimeout(300);
  298 |   });
  299 | 
  300 |   test('Start button is visible and clickable', async ({ page }) => {
  301 |     const startBtn = page.locator('button').filter({ hasText: /START GAME/i });
  302 |     await startBtn.scrollIntoViewIfNeeded();
  303 |     await expect(startBtn).toBeVisible();
  304 |     await expect(startBtn).toBeEnabled();
  305 |   });
  306 | 
  307 |   test('clicking Start begins the game (score HUD appears)', async ({ page }) => {
  308 |     const startBtn = page.locator('button').filter({ hasText: /START GAME/i });
  309 |     await startBtn.scrollIntoViewIfNeeded();
  310 |     await startBtn.click();
  311 |     await page.waitForTimeout(200);
  312 |     // After starting, the HUD with SCORE should appear
  313 |     const hud = page.locator('text=SCORE:').first();
  314 |     await expect(hud).toBeVisible();
  315 |   });
  316 | 
  317 |   test('game area responds to mouse movement (spaceship follows cursor)', async ({ page }) => {
  318 |     const startBtn = page.locator('button').filter({ hasText: /START GAME/i });
  319 |     await startBtn.scrollIntoViewIfNeeded();
  320 |     await startBtn.click();
  321 |     await page.waitForTimeout(200);
  322 | 
  323 |     // Move mouse to different X positions and verify ship follows
  324 |     const gameArea = page.locator('[style*="cursor: none"]').first();
  325 |     const box = await gameArea.boundingBox();
  326 |     if (box) {
  327 |       await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.5);
  328 |       await page.waitForTimeout(100);
  329 |       // Ship SVG should exist
  330 |       const ship = page.locator('svg path[d*="M20,0"]').first();
  331 |       await expect(ship).toBeVisible();
  332 |     }
  333 |   });
  334 | });
  335 | 
  336 | // ─── Suite: Particle Vortex GPGPU ──────────────────────────────────────────────
  337 | 
  338 | test.describe('ParticleVortex — GPGPU WebGL performance benchmark', () => {
  339 |   test.beforeEach(async ({ page }) => {
  340 |     await page.goto('/');
  341 |     await page.waitForSelector('h1', { timeout: 10000 });
  342 |   });
  343 | 
  344 |   test('Benchmark HUD is visible and displays particle count', async ({ page }) => {
  345 |     const hud = page.locator('text=Extreme Rendering Benchmark').first();
  346 |     await hud.scrollIntoViewIfNeeded();
  347 |     await expect(hud).toBeVisible();
  348 | 
  349 |     const particlesText = page.locator('text=1,000,000').first();
  350 |     await expect(particlesText).toBeVisible();
  351 |   });
  352 | 
  353 |   test('Block Main Thread button toggles state', async ({ page }) => {
  354 |     const blockBtn = page.locator('button').filter({ hasText: /BLOCK MAIN THREAD/i }).first();
  355 |     await blockBtn.scrollIntoViewIfNeeded();
  356 |     await expect(blockBtn).toBeVisible();
  357 | 
  358 |     // Click to activate lag simulation
  359 |     await blockBtn.click();
> 360 |     await expect(blockBtn).toHaveText(/MAIN THREAD BLOCKED/i);
      |                            ^ Error: expect(locator).toHaveText(expected) failed
  361 | 
  362 |     // Turn it off so Playwright can continue cleanly
  363 |     // Use force true in case the main thread is choking
  364 |     await blockBtn.click({ force: true });
  365 |     await expect(blockBtn).toHaveText(/BLOCK MAIN THREAD/i);
  366 |   });
  367 | });
  368 | 
  369 | // ─── Suite: Accessibility ─────────────────────────────────────────────────────
  370 | 
  371 | test.describe('Accessibility', () => {
  372 |   test.beforeEach(async ({ page }) => {
  373 |     await page.goto('/');
  374 |     await page.waitForSelector('h1', { timeout: 10000 });
  375 |   });
  376 | 
  377 |   test('page has exactly one <h1>', async ({ page }) => {
  378 |     const h1Count = await page.locator('h1').count();
  379 |     expect(h1Count).toBe(1);
  380 |   });
  381 | 
  382 |   test('all interactive buttons have accessible text', async ({ page }) => {
  383 |     await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  384 |     await page.waitForTimeout(200);
  385 | 
  386 |     const buttons = page.locator('button');
  387 |     const count = await buttons.count();
  388 |     for (let i = 0; i < count; i++) {
  389 |       const text = await buttons.nth(i).textContent();
  390 |       expect(text!.trim().length).toBeGreaterThan(0);
  391 |     }
  392 |   });
  393 | 
  394 |   test('no elements overflow horizontally (no unintended X scroll)', async ({ page }) => {
  395 |     const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  396 |     const viewportWidth = await page.evaluate(() => window.innerWidth);
  397 |     // Allow small subpixel differences (1px tolerance)
  398 |     expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1);
  399 |   });
  400 | });
  401 | 
```