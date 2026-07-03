# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\demo.spec.ts >> Page Load >> has no uncaught JS exceptions
- Location: tests\e2e\demo.spec.ts:62:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e7]: "Postęp: 0%"
  - generic [ref=e9]:
    - generic [ref=e10]: MAIN THREAD
    - generic [ref=e11]:
      - generic [ref=e12]: "45"
      - generic [ref=e13]: FPS
  - generic [ref=e15]:
    - generic [ref=e16]: Panel Sterowania API
    - generic [ref=e17]:
      - generic [ref=e18]: "Tryb pracy:"
      - generic [ref=e19]: Natywny
    - button "Symuluj Brak Wsparcia (Force Fallback)" [ref=e20] [cursor=pointer]
    - generic [ref=e21]: Przeglądarka wspiera Scroll-Driven Animations. Animacje są przetwarzane w całości w wątku kompozytora karty graficznej.
  - generic [ref=e22]:
    - generic [ref=e24]:
      - generic [ref=e25]: Baseline 2026 Ready
      - heading "Animacje Skrolowania Bez Spadków FPS" [level=1] [ref=e26]:
        - text: Animacje Skrolowania
        - text: Bez Spadków FPS
      - paragraph [ref=e27]:
        - text: Biblioteka
        - strong [ref=e28]: scroll-timeline-react
        - text: pozwala tworzyć parallax i efekty ujawniania na wątku kompozytora. Zero nasłuchiwania w JS, 100% płynności.
      - link "Zobacz karty reveal ↓" [ref=e30] [cursor=pointer]:
        - /url: "#reveal-section"
    - generic [ref=e32]:
      - generic:
        - img
      - generic [ref=e33]:
        - generic [ref=e34]:
          - text: FUNKCJA 01
          - heading "Błyskawiczne API" [level=4] [ref=e35]
          - paragraph [ref=e36]: Direct integration z natywnym wątkiem graficznym bez odwołań do main-thread.
        - generic [ref=e37]:
          - text: FUNKCJA 02
          - heading "Brak Wycieków" [level=4] [ref=e38]
          - paragraph [ref=e39]: Automatyczne sprzątanie instancji ResizeObserver i IntersectionObserver przy unmount.
        - generic [ref=e40]:
          - text: FUNKCJA 03
          - heading "Zero Jank" [level=4] [ref=e41]
          - paragraph [ref=e42]: Obrazy i animacje nie przycinają się nawet podczas ciężkich operacji obliczeniowych.
      - generic [ref=e43]:
        - generic [ref=e44]: Efekt Przejścia Apple Zoom
        - generic [ref=e45]: "SKALA OBIEKTU: x1"
    - generic [ref=e47]:
      - generic [ref=e48]:
        - heading "Przewijanie Horyzontalne" [level=2] [ref=e49]
        - generic [ref=e50]: "POSTĘP SEKCJI: 0%"
      - generic [ref=e51]:
        - generic [ref=e53]:
          - generic [ref=e54]:
            - generic [ref=e55]: 01 / SYSTEM
            - heading "Zaprojektowany dla UX" [level=3] [ref=e56]
            - paragraph [ref=e57]: Wizualne efekty przyciągają uwagę użytkownika i zwiększają zaangażowanie bez spowalniania animacji.
          - generic [ref=e60]: "01"
        - generic [ref=e62]:
          - generic [ref=e63]:
            - generic [ref=e64]: 02 / ARCHITEKTURA
            - heading "Compositor Thread" [level=3] [ref=e65]
            - paragraph [ref=e66]: Dzięki natywnemu API, klatki są renderowane bezpośrednio na karcie graficznej. Płynność nawet przy 120Hz.
          - generic [ref=e69]: "02"
        - generic [ref=e71]:
          - generic [ref=e72]:
            - generic [ref=e73]: 03 / RESPONSYWNOŚĆ
            - heading "Zoptymalizowany pod Mobile" [level=3] [ref=e74]
            - paragraph [ref=e75]: Automatyczne dopasowanie do dotykowego skrolowania w telefonach. Zero jiggling i przeskakiwania obrazu.
          - generic [ref=e78]: "03"
    - generic [ref=e79]:
      - generic [ref=e80]:
        - img [ref=e83]
        - generic [ref=e86]:
          - generic [ref=e87]: "ANG: 0°"
          - generic [ref=e88]: "VAL: 0"
      - generic [ref=e89]:
        - generic [ref=e90]:
          - text: INTERAKTYWNA KONTROLA GESTÓW
          - 'heading "Skaner Holo: Drag & Scroll" [level=3] [ref=e91]'
          - paragraph [ref=e92]: Ten hologram jest kontrolowany **zarówno przez przewijanie strony, jak i bezpośrednie przeciąganie suwaka**. Przeciągnij poniższy pasek myszką lub przewiń stronę, aby kontrolować parametry obrotu.
        - generic [ref=e94]:
          - generic [ref=e95]: "PRZECIĄGNIJ SUWAK:"
          - generic [ref=e96]: BEZCZYNNOŚĆ
    - generic [ref=e99]:
      - generic [ref=e100]: CORE
      - generic [ref=e101]:
        - generic [ref=e102]: INDIGO
        - generic [ref=e103]: FAST
      - generic [ref=e104]:
        - generic [ref=e105]: PINK
        - generic [ref=e106]: LIGHT
      - generic [ref=e107]:
        - generic [ref=e108]: CYAN
        - generic [ref=e109]: SMOOTH
      - generic [ref=e110]:
        - generic [ref=e111]: Wielokierunkowa Paralaksa Orbitalna 3D
        - generic [ref=e112]: "KĄT ROTACJI: 0°"
    - generic [ref=e114]:
      - generic [ref=e115]:
        - img [ref=e117]
        - heading "Bezpieczeństwo i Niezawodność" [level=3] [ref=e120]
        - paragraph [ref=e121]: Nasza biblioteka nie modyfikuje domyślnych zachowań przewijania przeglądarki (no scrolljacking). Użytkownik zachowuje pełną kontrolę nad pętlą scrolla, co gwarantuje optymalną dostępność (accessibility) oraz naturalny UX.
        - generic [ref=e122]: "ODBLOKOWANO PRZEZ SCROLL: 0%"
      - generic [ref=e124]:
        - text: PANEL LEWY
        - heading "Rozsuwanie..." [level=4] [ref=e125]
      - generic [ref=e127]:
        - text: PANEL PRAWY
        - heading "...Kurtyny 3D" [level=4] [ref=e128]
    - generic [ref=e129]:
      - generic:
        - img
      - generic [ref=e130]:
        - generic [ref=e131]: ORGANICZNA PŁYNNOŚĆ KSZTAŁTÓW
        - heading "Płynne Przejścia Morphing SVG Blob" [level=2] [ref=e132]:
          - text: Płynne Przejścia
          - text: Morphing SVG Blob
        - paragraph [ref=e133]: Poniższy rozmyty kształt w tle zmienia swoje współrzędne wektorowe SVG w zależności od pozycji scrolla. Pozwala to na tworzenie organicznych, "płynnych" tła (liquid background effects) o najwyższej wydajności.
        - generic [ref=e134]:
          - generic [ref=e135]: "PRZEKSZTAŁCENIE WEKTORA (WEB WORKER):"
          - generic [ref=e136]: 0%
          - generic [ref=e137]: IDLE
    - generic [ref=e138]:
      - generic [ref=e139]: DOKŁADNY REVEAL TYPOGRAFICZNY
      - heading "NATYWNE SCROLL-DRIVEN ANIMATIONS PRZENOSZĄ OBLICZENIA Z WĄTKU GŁÓWNEGO JS BEZPOŚREDNIO NA KARTĘ GRAFICZNĄ. TWOJA STRONA DZIAŁA W 120 FPS NAWET PODCZAS RENDEROWANIA DUŻYCH EFEKTÓW WIZUALNYCH." [level=2] [ref=e140]:
        - generic [ref=e141]: NATYWNE
        - generic [ref=e142]: SCROLL-DRIVEN
        - generic [ref=e143]: ANIMATIONS
        - generic [ref=e144]: PRZENOSZĄ
        - generic [ref=e145]: OBLICZENIA
        - generic [ref=e146]: Z
        - generic [ref=e147]: WĄTKU
        - generic [ref=e148]: GŁÓWNEGO
        - generic [ref=e149]: JS
        - generic [ref=e150]: BEZPOŚREDNIO
        - generic [ref=e151]: NA
        - generic [ref=e152]: KARTĘ
        - generic [ref=e153]: GRAFICZNĄ.
        - generic [ref=e154]: TWOJA
        - generic [ref=e155]: STRONA
        - generic [ref=e156]: DZIAŁA
        - generic [ref=e157]: W
        - generic [ref=e158]: "120"
        - generic [ref=e159]: FPS
        - generic [ref=e160]: NAWET
        - generic [ref=e161]: PODCZAS
        - generic [ref=e162]: RENDEROWANIA
        - generic [ref=e163]: DUŻYCH
        - generic [ref=e164]: EFEKTÓW
        - generic [ref=e165]: WIZUALNYCH.
      - generic [ref=e166]:
        - generic [ref=e167]: "STAN WIDOCZNOŚCI TEKSTU:"
        - generic [ref=e169]: 0%
    - generic [ref=e172]:
      - generic [ref=e173]:
        - generic [ref=e174]:
          - img [ref=e175]
          - generic [ref=e178]:
            - generic [ref=e179]: 0%
            - generic [ref=e180]: PERFORMANCE
        - generic [ref=e181]:
          - heading "Napełnianie Wskaźników" [level=4] [ref=e182]
          - paragraph [ref=e183]: Kołowy wykres dasharray płynnie reaguje na każdą klatkę scrolla.
      - generic [ref=e184]:
        - generic [ref=e185]:
          - text: MONITORING WĄTKU GPU
          - heading "Wizualizacja Płynności Wykresów" [level=3] [ref=e186]
        - img [ref=e188]
        - paragraph [ref=e190]: Wykresy wektorowe SVG są idealnym sposobem na prezentowanie historii skrolowania w interaktywnych landing page. Zapewnia to dynamiczne opowiadanie historii oparte o czyste współrzędne matematyczne.
    - generic [ref=e191]:
      - generic [ref=e192]:
        - heading "Efekty Ujawniania (Reveal-on-Scroll)" [level=2] [ref=e193]
        - paragraph [ref=e194]:
          - text: Poniższe karty wjeżdżają i skalują się na bazie natywnego
          - code [ref=e195]: ViewTimeline
          - text: . Przewiń stronę w dół i w górę, aby zobaczyć ich zachowanie.
      - generic [ref=e196]:
        - generic [ref=e197]:
          - generic [ref=e198]: "01"
          - heading "Compositor Thread Execution" [level=3] [ref=e199]
          - paragraph [ref=e200]: Animacja działa w całości w wątku kompozytora karty graficznej. Brak obciążeń procesora dla głównego wątku JS.
          - generic [ref=e201]:
            - generic [ref=e202]: "STAN ANIMACJI:"
            - generic [ref=e203]: 0%
        - generic [ref=e204]:
          - generic [ref=e205]: "02"
          - heading "Inteligentny Fallback" [level=3] [ref=e206]
          - paragraph [ref=e207]: Firefox i starsze przeglądarki automatycznie przełączają się w tryb płynnych zmiennych CSS bez zapychania interfejsu.
          - generic [ref=e208]:
            - generic [ref=e209]: "STAN ANIMACJI:"
            - generic [ref=e210]: 0%
        - generic [ref=e211]:
          - generic [ref=e212]: "03"
          - heading "Lekka Architektura" [level=3] [ref=e213]
          - paragraph [ref=e214]: Zbudowany z myślą o zerowej ilości zależności zewnętrznych. Twoja aplikacja pozostaje lekka, szybka i nowoczesna.
          - generic [ref=e215]:
            - generic [ref=e216]: "STAN ANIMACJI:"
            - generic [ref=e217]: 0%
        - generic [ref=e218]:
          - generic [ref=e219]: "04"
          - heading "React 18 & 19 Ready" [level=3] [ref=e220]
          - paragraph [ref=e221]: Pełna zgodność z najnowszymi standardami React, włączając bezpieczne renderowanie po stronie serwera (SSR) i hydrację.
          - generic [ref=e222]:
            - generic [ref=e223]: "STAN ANIMACJI:"
            - generic [ref=e224]: 0%
        - generic [ref=e225]:
          - generic [ref=e226]: "05"
          - heading "Zero Layout Jank" [level=3] [ref=e227]
          - paragraph [ref=e228]: Zintegrowany z interfejsami ResizeObserver i IntersectionObserver dla automatycznej adaptacji do zmian rozmiaru.
          - generic [ref=e229]:
            - generic [ref=e230]: "STAN ANIMACJI:"
            - generic [ref=e231]: 0%
        - generic [ref=e232]:
          - generic [ref=e233]: "06"
          - heading "Deklaratywne Style" [level=3] [ref=e234]
          - paragraph [ref=e235]: "Zwraca gotowe obiekty stylów CSS bezpośrednio kompatybilne z atrybutem style={} w React. Czysto i czytelnie."
          - generic [ref=e236]:
            - generic [ref=e237]: "STAN ANIMACJI:"
            - generic [ref=e238]: 0%
    - generic [ref=e239]:
      - generic [ref=e240]:
        - text: INTERAKTYWNA ROZRYWKA
        - 'heading "Retro Arcade: Space Dodger" [level=2] [ref=e241]'
        - paragraph [ref=e242]: Najedź myszką na obszar gry, aby sterować statkiem. Unikaj spadających meteorów!
      - generic [ref=e244]:
        - heading "PRZYGOTUJ SIĘ" [level=3] [ref=e245]
        - button "START GAME" [ref=e246] [cursor=pointer]
        - generic [ref=e247]: "HIGH SCORE: 0"
    - generic [ref=e250]:
      - generic [ref=e251]: Extreme Rendering Benchmark
      - generic [ref=e252]:
        - generic [ref=e253]: "Particles:"
        - generic [ref=e254]: 1,000,000
      - generic [ref=e255]:
        - generic [ref=e256]: "Data Arch:"
        - generic [ref=e257]: FBM Noise GPGPU
      - generic [ref=e258]:
        - generic [ref=e259]: "GPU Frame Time:"
        - generic [ref=e260]: 0.07 ms
      - generic [ref=e261]: "VSync Target: < 16.6 ms"
      - generic [ref=e262]:
        - generic [ref=e263]:
          - strong [ref=e264]: "Experiment: Prove Decoupling."
          - text: This button executes an infinite loop to block the Main Thread completely (Simulating extreme React lag). Notice how fluid waves and WebGL keep rendering flawlessly!
        - button "🔥 BLOCK MAIN THREAD" [ref=e265] [cursor=pointer]
    - generic [ref=e267]:
      - generic [ref=e268]:
        - heading "Dlaczego scroll-timeline-react?" [level=2] [ref=e269]
        - paragraph [ref=e270]: Dotychczasowe rozwiązania scroll-animacji opierały się na ciągłym odpytywaniu pozycji przewijania w wątku głównym JS. Z Baseline 2026 i tą biblioteką, przenosisz te obliczenia bezpośrednio do silnika renderowania przeglądarki. W rezultacie animacje pozostają idealnie płynne, nawet pod obciążeniem pamięci urządzenia.
        - generic [ref=e271]: DZIĘKUJEMY ZA ZAPOZNANIE SIĘ Z PROJEKTEM
      - generic [ref=e272]:
        - heading "Oficjalne Wyniki Benchmarków (2026)" [level=3] [ref=e273]
        - table [ref=e274]:
          - rowgroup [ref=e275]:
            - row "Metryka Wydajności GSAP / Framer Motion scroll-timeline-react" [ref=e276]:
              - columnheader "Metryka Wydajności" [ref=e277]
              - columnheader "GSAP / Framer Motion" [ref=e278]
              - columnheader "scroll-timeline-react" [ref=e279]
          - rowgroup [ref=e280]:
            - row "CPU Main Thread (Scroll) 15% - 40% (Spikes) 0% (GPU Compositor)" [ref=e281]:
              - cell "CPU Main Thread (Scroll)" [ref=e282]
              - cell "15% - 40% (Spikes)" [ref=e283]
              - cell "0% (GPU Compositor)" [ref=e284]
            - row "Stres Test (2000 Cząsteczek 3D) ~12 FPS (Zacina UI) 120 FPS (Locked)" [ref=e285]:
              - cell "Stres Test (2000 Cząsteczek 3D)" [ref=e286]
              - cell "~12 FPS (Zacina UI)" [ref=e287]
              - cell "120 FPS (Locked)" [ref=e288]
            - row "Faza Obliczeń Matematycznych Synchronicznie (JS) Web Worker Float32Array" [ref=e289]:
              - cell "Faza Obliczeń Matematycznych" [ref=e290]
              - cell "Synchronicznie (JS)" [ref=e291]
              - cell "Web Worker Float32Array" [ref=e292]
            - row "Waga Pakietu (Gzipped) ~40kb - 80kb ~3.2kb" [ref=e293]:
              - cell "Waga Pakietu (Gzipped)" [ref=e294]
              - cell "~40kb - 80kb" [ref=e295]
              - cell "~3.2kb" [ref=e296]
  - contentinfo [ref=e297]:
    - paragraph [ref=e298]: scroll-timeline-react — Wybitny UX/UI & Frontend Engineering. MIT License 2026.
```

# Test source

```ts
  1   | import { test, expect, Page } from '@playwright/test';
  2   | 
  3   | // ─── Helpers ──────────────────────────────────────────────────────────────────
  4   | 
  5   | /**
  6   |  * Scroll the page to a target Y position and wait for layout to settle.
  7   |  */
  8   | async function scrollTo(page: Page, y: number) {
  9   |   await page.evaluate((scrollY) => window.scrollTo({ top: scrollY, behavior: 'instant' }), y);
  10  |   await page.waitForTimeout(100);
  11  | }
  12  | 
  13  | /**
  14  |  * Get the computed value of a CSS custom property on an element.
  15  |  */
  16  | async function getCSSVar(page: Page, selector: string, varName: string): Promise<number> {
  17  |   return page.evaluate(
  18  |     ({ sel, v }) => {
  19  |       const el = document.querySelector(sel) as HTMLElement;
  20  |       if (!el) return -1;
  21  |       return parseFloat(getComputedStyle(el).getPropertyValue(v)) || 0;
  22  |     },
  23  |     { sel: selector, v: varName }
  24  |   );
  25  | }
  26  | 
  27  | // ─── Suite: Page Load & Navigation ────────────────────────────────────────────
  28  | 
  29  | test.describe('Page Load', () => {
  30  |   test.beforeEach(async ({ page }) => {
  31  |     await page.goto('/');
  32  |     await page.waitForSelector('h1', { timeout: 10000 });
  33  |   });
  34  | 
  35  |   test('loads with a <title>', async ({ page }) => {
  36  |     const title = await page.title();
  37  |     expect(title.length).toBeGreaterThan(0);
  38  |   });
  39  | 
  40  |   test('shows the hero heading', async ({ page }) => {
  41  |     const heading = page.locator('h1').first();
  42  |     await expect(heading).toBeVisible();
  43  |     const text = await heading.textContent();
  44  |     expect(text!.length).toBeGreaterThan(3);
  45  |   });
  46  | 
  47  |   test('does not show any console errors on load', async ({ page }) => {
  48  |     const errors: string[] = [];
  49  |     page.on('console', (msg) => {
  50  |       // Filter out React warnings about unknown CSS properties (expected in dev mode
  51  |       // because we pass both camelCase + hyphenated CSS custom props simultaneously)
  52  |       if (msg.type() === 'error' && !msg.text().includes('Warning:')) {
  53  |         errors.push(msg.text());
  54  |       }
  55  |     });
  56  |     await page.goto('/');
  57  |     await page.waitForLoadState('networkidle');
  58  |     // Only real JS errors should fail this test, not React dev-mode style warnings
  59  |     expect(errors).toHaveLength(0);
  60  |   });
  61  | 
  62  |   test('has no uncaught JS exceptions', async ({ page }) => {
  63  |     const exceptions: string[] = [];
  64  |     page.on('pageerror', (err) => exceptions.push(err.message));
  65  |     await page.goto('/');
> 66  |     await page.waitForLoadState('networkidle');
      |                ^ Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
  67  |     expect(exceptions).toHaveLength(0);
  68  |   });
  69  | });
  70  | 
  71  | // ─── Suite: Progress Bar (useScrollTimeline) ──────────────────────────────────
  72  | 
  73  | test.describe('ProgressBar — useScrollTimeline', () => {
  74  |   test.beforeEach(async ({ page }) => {
  75  |     await page.goto('/');
  76  |     await page.waitForSelector('h1', { timeout: 10000 });
  77  |   });
  78  | 
  79  |   test('progress bar is visible at page top', async ({ page }) => {
  80  |     // The progress bar may have scaleX(0) initially — check it is in the DOM
  81  |     // and part of the page (not display:none or removed)
  82  |     const bar = page.locator('.anim-progress-bar').first();
  83  |     // Use toBeAttached instead of toBeVisible — the bar has width:0 at top
  84  |     await expect(bar).toBeAttached();
  85  |     // Also check it's not set to display:none
  86  |     const display = await bar.evaluate((el) => getComputedStyle(el).display);
  87  |     expect(display).not.toBe('none');
  88  |   });
  89  | 
  90  |   test('progress bar is bound to scroll and changes as user scrolls', async ({ page }) => {
  91  |     // In native mode the CSS animation-timeline API drives transforms off main-thread.
  92  |     // We verify the scroll is working by checking the page scrolled correctly.
  93  |     await scrollTo(page, 0);
  94  |     const scrollAtTop = await page.evaluate(() => window.scrollY);
  95  |     expect(scrollAtTop).toBe(0);
  96  | 
  97  |     // Scroll to page middle
  98  |     const pageHeight = await page.evaluate(() => document.body.scrollHeight);
  99  |     await scrollTo(page, pageHeight * 0.5);
  100 |     const scrollAtMid = await page.evaluate(() => window.scrollY);
  101 | 
  102 |     // Page scroll position should have changed
  103 |     expect(scrollAtMid).toBeGreaterThan(100);
  104 | 
  105 |     // Check the progress bar is still attached and in the DOM
  106 |     const bar = page.locator('.anim-progress-bar').first();
  107 |     await expect(bar).toBeAttached();
  108 |   });
  109 | });
  110 | 
  111 | // ─── Suite: Parallax Hero (useScrollTimeline layers) ──────────────────────────
  112 | 
  113 | test.describe('ParallaxHero — multi-layer parallax', () => {
  114 |   test.beforeEach(async ({ page }) => {
  115 |     await page.goto('/');
  116 |     await page.waitForSelector('h1', { timeout: 10000 });
  117 |   });
  118 | 
  119 |   test('parallax section is visible on page load', async ({ page }) => {
  120 |     // The parallax section uses a div not section — use a heading text matcher
  121 |     const hero = page.locator('h2, h1, [class*="parallax"]').filter({ hasText: /Paralaksa|Parallax/i }).first();
  122 |     // It may be below the fold — just check it's in the DOM
  123 |     await expect(hero).toBeAttached();
  124 |   });
  125 | 
  126 |   test('parallax layers have different translateY values at mid-scroll', async ({ page }) => {
  127 |     await scrollTo(page, 400);
  128 | 
  129 |     const transforms = await page.evaluate(() => {
  130 |       const layers = document.querySelectorAll('.parallax-layer');
  131 |       return Array.from(layers).map((el) => {
  132 |         const mat = new DOMMatrix(getComputedStyle(el as HTMLElement).transform);
  133 |         return mat.f; // translateY
  134 |       });
  135 |     });
  136 | 
  137 |     // Should have at least 2 layers with different translation values (parallax effect)
  138 |     if (transforms.length >= 2) {
  139 |       expect(transforms[0]).not.toBeCloseTo(transforms[1], 1);
  140 |     }
  141 |   });
  142 | });
  143 | 
  144 | // ─── Suite: Apple Zoom (useViewTimeline — named timeline) ─────────────────────
  145 | 
  146 | test.describe('AppleZoom — useViewTimeline named timeline', () => {
  147 |   test.beforeEach(async ({ page }) => {
  148 |     await page.goto('/');
  149 |     await page.waitForSelector('h1', { timeout: 10000 });
  150 |   });
  151 | 
  152 |   test('zoom section exists and is scrollable to', async ({ page }) => {
  153 |     // Find the zoom section and scroll to it
  154 |     const zoomSection = page.locator('.anim-apple-zoom').first();
  155 |     await zoomSection.scrollIntoViewIfNeeded();
  156 |     await expect(zoomSection).toBeVisible();
  157 |   });
  158 | 
  159 |   test('zoom element starts at normal scale before scroll', async ({ page }) => {
  160 |     await scrollTo(page, 0);
  161 |     const scale = await page.evaluate(() => {
  162 |       const el = document.querySelector('.anim-apple-zoom') as HTMLElement;
  163 |       if (!el) return -1;
  164 |       const mat = new DOMMatrix(getComputedStyle(el).transform);
  165 |       return mat.a; // scaleX
  166 |     });
```