# 🚀 scroll-timeline-react

![npm](https://img.shields.io/npm/v/scroll-timeline-react?color=10b981&style=for-the-badge) ![bundle size](https://img.shields.io/bundlephobia/minzip/scroll-timeline-react?color=a855f7&style=for-the-badge) ![license](https://img.shields.io/npm/l/scroll-timeline-react?color=3b82f6&style=for-the-badge)

<div align="center">
  <p><strong>🔥 Bezkompromisowe i w 100% natywne animacje skrolowania dla Reacta (Zero JavaScriptowych Listenerów).</strong></p>
  <p>
    <a href="https://dpawlikowski.github.io/scroll-timeline-react/"><strong>👀 Zobacz Live Demo</strong></a>
  </p>
</div>
Cześć! 👋 Witaj w **scroll-timeline-react**. 

To biblioteka, która pozwala na tworzenie oszałamiających animacji napędzanych scrollem (np. efekty Parallax, pojawianie się elementów, paski postępu) w React. Ale uwaga – to nie jest "kolejna" biblioteka do animacji.

Pod maską używamy najnowszego standardu **CSS Scroll-Driven Animations**, co oznacza jedną niezwykłą rzecz: **Twoje animacje działają z zerowym zużyciem procesora (0% CPU) w głównym wątku JavaScript!**

---

## 🤷‍♂️ Dlaczego powinieneś spróbować? (Po ludzku)

Znasz to uczucie, kiedy dodajesz fajną animację na scroll, a strona nagle zaczyna "chrupać" i klatkować przy przewijaniu? Dzieje się tak, ponieważ standardowe podejście (nasłuchiwanie `window.addEventListener('scroll')`) zmusza przeglądarkę do wykonywania ciężkiej pracy przy każdym milimetrze scrolla. Twój kod walczy wtedy o zasoby z całą resztą aplikacji Reacta.

`scroll-timeline-react` **omija ten problem całkowicie**. Zrzucamy całą ciężką pracę na kartę graficzną (GPU) i tzw. *Compositor Thread* przeglądarki. Nawet jeśli Twój główny wątek całkowicie się zawiesi z powodu trudnych obliczeń, animacje będą nadal płynąć w idealnych 60 (lub 144!) klatkach na sekundę.

A co ze starszymi przeglądarkami (np. Safari)? Spokojnie. Zbudowaliśmy w pełni automatyczny, wysoce zoptymalizowany system *Fallback* (z globalnym `ScrollEngine`), który transparentnie przejmie stery, gwarantując, że każdy użytkownik zobaczy Twoją animację.

---

## 📦 Instalacja

Wystarczy dodać paczkę do projektu. Biblioteka waży zaledwie **~3kb** (gzipped) i nie posiada ciężkich zależności!

```bash
npm install scroll-timeline-react
```

---

## 🎨 Przykłady Użycia (Od Zera Do Bohatera)

Zaprojektowaliśmy API tak, aby było maksymalnie przyjazne (Developer Experience). Większości rzeczy nie musisz nawet konfigurować!

### 1. Błyskawiczny Efekt Parallax (Zrób to w 10 sekund)
Chcesz, żeby tło przesuwało się wolniej niż reszta strony? Użyj gotowego komponentu `<Parallax>`.

```tsx
import { Parallax } from 'scroll-timeline-react';

export default function HeroSection() {
  return (
    <div style={{ height: '100vh', overflow: 'hidden', position: 'relative' }}>
      
      {/* Tło przesuwa się o połowę wolniej (speed: 0.5) */}
      <Parallax speed={0.5} style={{ position: 'absolute', width: '100%' }}>
        <img src="https://example.com/kosmos.jpg" alt="Kosmos" />
      </Parallax>
      
      {/* Tekst przesuwa się o 50% SZYBCIEJ niż scroll (speed: 1.5) */}
      <Parallax speed={1.5} style={{ position: 'relative', zIndex: 10 }}>
        <h1>Witaj w przyszłości!</h1>
      </Parallax>

    </div>
  );
}
```

### 2. Płynne Pojawianie Się Elementów (Komponent `<Reveal>`)
Nie chcesz pisać własnych klatek kluczowych? Przygotowaliśmy presety! Komponent animuje się automatycznie, gdy wjeżdża na ekran.

```tsx
import { Reveal } from 'scroll-timeline-react';

export default function Features() {
  return (
    <section style={{ padding: '100px 0' }}>
      
      {/* Element płynnie wjeżdża z dołu i zyskuje przezroczystość */}
      <Reveal preset="fade-up" inset="10% 30%">
        <div className="card">Nasza super funkcja nr 1</div>
      </Reveal>

      {/* Element "puchnie" ze środka ekranu */}
      <Reveal preset="scale-in">
        <div className="card">Nasza super funkcja nr 2</div>
      </Reveal>

    </section>
  );
}
```
- **Zdefiniowane presety:** `'fade-up' | 'scale-in' | 'blur-reveal' | 'slide-right' | 'slide-left' | 'zoom-out' | 'rotate-in' | 'flip-x' | 'flip-y' | 'bounce' | 'swing' | 'pulse'`
- **Krzywa zmian (Easing):** Domyślnie wszystkie efekty są liniowe względem Twojego scrolla. Możesz to zmienić za pomocą propa `easing="cubic-bezier(0.25, 1, 0.5, 1)"` aby dodać dynamiki!

### 3. Własne Efekty (Narzędzie dla Twórców)
Masz dwie opcje konfiguracji własnych animacji. 
**A) Inline Keyframes** (szybkie, idealne na jeden element):
```tsx
<Reveal keyframes="from { rotate: 0deg } to { rotate: 360deg }">Dowolny element!</Reveal>
```

**B) Globalne Presety (Najlepszy DX i Wydajność!)**
Możesz zarejestrować **własny preset** podczas inicjalizacji aplikacji (np. w `index.tsx`), a potem używać go wszędzie! Biblioteka użyje hashowania (DJB2), aby upewnić się, że style w DOM nie będą klonowane.
```tsx
import { defineScrollPreset, Reveal } from 'scroll-timeline-react';

// Zdefiniuj raz w całej aplikacji:
defineScrollPreset('my-wobble', `
  0% { transform: translateX(0%); }
  15% { transform: translateX(-25%) rotate(-5deg); }
  30% { transform: translateX(20%) rotate(3deg); }
  100% { transform: translateX(0%); }
`);

// Używaj wszędzie z idealnym Tree-Shakingiem!
export function App() {
  return <Reveal preset="my-wobble">Ale super DX!</Reveal>
}
```

*Parametr `inset="10% 30%"` oznacza, że animacja zacznie się, gdy element przekroczy 10% dołu ekranu, a zakończy, gdy osiągnie 30%.*

---

## 🛠️ Zaawansowane Hooki (Dla weteranów)

Jeśli potrzebujesz absolutnej kontroli i chcesz powiązać scroll z własnym kodem CSS, możesz użyć niskopoziomowych hooków.

### Przykład A: Pasek Postępu Scrollowania na samej górze strony
Klasyczny bajer na blogach. Chcemy, aby pasek rósł od 0 do 100% szerokości wraz z czytaniem artykułu.

```tsx
import { useScrollTimeline } from 'scroll-timeline-react';
import './progress.css'; 
// W pliku CSS: 
// @keyframes rosnacy-pasek { from { width: 0%; } to { width: 100%; } }

export function ScrollProgressBar() {
  // source: 'root' oznacza, że słuchamy scrolla całego okna przeglądarki
  const { targetRef, targetStyle } = useScrollTimeline({ source: 'root' });
  
  return (
    <div 
      ref={targetRef} 
      style={{
        ...targetStyle,
        position: 'fixed',
        top: 0,
        height: '4px',
        background: 'red',
        animationName: 'rosnacy-pasek' // łączymy naszą animację z hookiem!
      }} 
    />
  );
}
```

### Przykład B: Ożywienie Grafiki wektorowej (SVG)
Chcesz, by wykres rysował się sam, kiedy użytkownik do niego przewinie?
Użyjemy hooka `useViewTimeline`, który reaguje tylko wtedy, gdy element wejdzie w kadr kamery.

```tsx
import { useViewTimeline } from 'scroll-timeline-react';

export function RysujacySieWykres() {
  const { ref, style } = useViewTimeline();
  
  return (
    <svg viewBox="0 0 100 100" ref={ref}>
      <path 
        d="M 10 90 L 50 10 L 90 90" 
        stroke="blue" 
        strokeWidth="2"
        fill="transparent"
        style={{
          ...style,
          animationName: 'rysuj-linie', // @keyframes rysuj-linie { to { stroke-dashoffset: 0 } }
          strokeDasharray: '200',
          strokeDashoffset: '200'
        }} 
      />
    </svg>
  );
}
```

### Przykład C: Odczyt Progressu w Czasie Rzeczywistym (Dla grafiki 3D)
Budujesz stronę 3D w Three.js albo masz milion cząsteczek na Canvasie? Nie używaj CSS. Wyciągnij surową wartość scrolla za pomocą `useAnimationProgress` i wyślij ją np. do Web Workera!

```tsx
import { useRef, useEffect } from 'react';
import { useAnimationProgress } from 'scroll-timeline-react';

export function Canvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Zwraca wartość od 0.0 do 1.0 z niesamowitą precyzją
  const progress = useAnimationProgress(containerRef);

  useEffect(() => {
    // Wysyłamy postęp do fizycznie osobnego wątku (Zero obciążenia Main Thread!)
    myWebWorker.postMessage({ type: 'scroll', value: progress });
  }, [progress]);

  return <div ref={containerRef} style={{ height: '300vh' }}>Nasz Canvas 3D</div>;
}
```

---

## ⚙️ Techniczna Analiza Architektury (Dla Inżynierów)

Zastosowaliśmy najwyższe standardy inżynierii programowania:

1. **Brak Layout Thrashingu:** Aby wygenerować dynamiczne klatki kluczowe bez migotania ekranu, używamy `useInsertionEffect` wprowadzonego w React 18+. Style wstrzykiwane są tuż przed aktualizacją drzewa DOM.
2. **Centralny `ScrollEngine` (Singleton Ticker):** Jeśli starsza przeglądarka odpali *Fallback Mode*, wciąż nie uświadczysz lagów. Nawet jeśli wywołasz hooka 1000 razy, biblioteka stworzy **tylko jeden, globalny, pasywny event listener scrollowania** pod maską. To architektoniczne cudo wzorowane na silnikach takich jak GSAP.
3. **Czysta Praca Pamięci (Brak DOM Bloatu):** Dzięki wbudowanemu `StyleInjector`, klatki kluczowe CSS dla komponentów wstrzykiwane są do dokumentu tylko raz. Koniec z powielaniem `<style>` i wyciekami pamięci!
4. **Świadomy brak fizyki sprężynowej (`useSpring`):** Najpopularniejsze biblioteki (np. Framer Motion) promują dodawanie fizyki do scrolla. My **świadomie tego nie robimy**. Dlaczego? Obliczenia sprężynowe wymuszają renderowanie poklatkowe po stronie JS. Nasza filozofia to *Zero-JS / 100% Native CSS*, co czyni naszą bibliotekę lżejszą, a same animacje niezniszczalnie płynnymi, nawet na słabych telefonach komórkowych.

## 📜 Licencja
MIT License © 2026 Dominik Pawlikowski. Miłego kodowania!
